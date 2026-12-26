-- Ready to apply before/with the next frontend deploy (adds bindo:bi00 / 36 Qs, removes k3:k05 / 20 Qs).
-- Keeps legacy counts (k3:25, bindo:32) and k3:k05 accepted during SW cache rollout.
create or replace function portal_internal.credit_activity() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  monday date := date_trunc('week',now() at time zone 'Asia/Jakarta')::date;
  balance portal_internal.credits%rowtype;
  delta integer;
  bank integer;
  uid uuid := new.user_id;
begin
  if auth.uid() is not null and auth.uid() is distinct from uid then
    raise exception 'Activity owner mismatch' using errcode='42501';
  end if;
  if tg_table_name='user_progress' then
    if new.item_kind <> 'done' or not (
         new.item_value @> '{"v":true}' or
         (new.item_value @> '{"deleted":true}' and jsonb_typeof(new.item_value->'awardedAt')='string') is true
       ) then return null; end if;
    if new.item_key !~ '^(pti:(m(0[1-9]|10)|lab-pti)|k3:(k0[1-5]|lab-k3)|sbd:(s(0[1-9]|1[0-4])|lab-erd)|algopro:(ap0[1-9]|lab-algopro)|so:(so(0[1-9]|10)|lab-so)|arkom:(ak(0[1-9]|10)|lab-arkom)|matdis:(md0[1-8]|lab-matdis)|desain:(dg0[1-6]|lab-dgm)|bindo:(bi0[0-8]|lab-bindo))$'
      then return null; end if;
  elsif tg_table_name='quiz_attempts' then
    bank := case new.course_id when 'pti' then 41 when 'k3' then 20 when 'sbd' then 74
      when 'algopro' then 36 when 'so' then 40 when 'arkom' then 40
      when 'matdis' then 32 when 'desain' then 24 when 'bindo' then 36 end;
    if bank is null or (
         new.total not in (10,20,bank)
         and not (new.course_id = 'k3' and new.total = 25)
         and not (new.course_id = 'bindo' and new.total = 32)
       )
       or new.score <> floor((new.correct::float8 / new.total)*100 + 0.5)
       or not isfinite(new.taken_at) then
      raise exception 'Inconsistent quiz result' using errcode='23514';
    end if;
  else raise exception 'Unexpected source'; end if;

  perform 1 from public.profiles p where p.user_id=uid for update;
  if not found then raise exception 'Sync the profile first' using errcode='23503'; end if;
  insert into portal_internal.credits(user_id,week_start) values(uid,monday)
    on conflict(user_id) do nothing;
  select * into strict balance from portal_internal.credits c where c.user_id=uid for update;
  if tg_table_name='user_progress' then
    if new.item_key=any(balance.modules) then return null; end if;
    balance.modules := array_append(balance.modules,new.item_key);
    delta := 20;
  else
    delta := 2 * (new.score-coalesce((balance.best->>new.course_id)::integer,0));
    if delta<=0 then return null; end if;
    balance.best := jsonb_set(balance.best,array[new.course_id],to_jsonb(new.score));
  end if;
  update portal_internal.credits set total=balance.total+delta,
    weekly=(case when balance.week_start=monday then balance.weekly else 0 end)+delta,
    week_start=monday,modules=balance.modules,best=balance.best where user_id=uid;
  update public.profiles set updated_at=now() where user_id=uid;
  return null;
end $$;
revoke all on function portal_internal.credit_activity()
  from public,anon,authenticated,service_role;
