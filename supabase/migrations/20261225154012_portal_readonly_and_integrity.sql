-- Apply as one transaction (migration runner). Requires docs/CLOUD_SYNC_SCHEMA.sql.
-- No user content is returned. Abort instead of queuing behind active clients.
set local lock_timeout='1200ms';
set local statement_timeout='10s';
create schema portal_internal;
revoke all on schema portal_internal from public, anon, authenticated, service_role;

-- Only the projection crosses the owner-only RLS boundary. No parameters, dynamic SQL,
-- user IDs, notes or profile attributes beyond the original six columns.
create function portal_internal.ranking()
returns table(display_name text,xp_weekly integer,xp_total integer,best_avg numeric,
              streak_days integer,updated_at timestamptz)
language sql stable security definer set search_path=''
as $$
  select left(coalesce(nullif(trim(p.display_name),''),'Mahasiswa TI'),40),
         p.xp_weekly,p.xp_total,p.best_avg,p.streak_days,p.updated_at
  from public.profiles p
  where p.leaderboard_opt_in is true and (select auth.uid()) is not null
$$;
revoke all on function portal_internal.ranking() from public, anon, authenticated, service_role;
grant execute on function portal_internal.ranking() to authenticated;

-- Private, bounded award state. Existing balances are preserved, never summed twice.
create table portal_internal.credits(
  user_id uuid primary key references auth.users(id) on delete cascade,
  total integer not null default 0, weekly integer not null default 0,
  week_start date not null,
  modules text[] not null default '{}', best jsonb not null default '{}'
);
alter table portal_internal.credits enable row level security;
revoke all on portal_internal.credits from public,anon,authenticated,service_role;

-- Legacy client always submits both XP counters in its profile upsert.
create function portal_internal.guard_profile() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  balance portal_internal.credits%rowtype;
  monday date := date_trunc('week',now() at time zone 'Asia/Jakarta')::date;
begin
  if tg_op='UPDATE' and new.user_id is distinct from old.user_id then
    raise exception 'Immutable profile owner' using errcode='42501';
  end if;
  if new.user_id is distinct from auth.uid() and auth.uid() is not null then
    raise exception 'Profile owner mismatch' using errcode='42501';
  end if;
  select * into balance from portal_internal.credits c where c.user_id=new.user_id;
  new.xp_total := coalesce(balance.total,0);
  new.xp_weekly := case when balance.week_start=monday then balance.weekly else 0 end;
  new.updated_at := now();
  new.best_avg := case when tg_op='UPDATE' then old.best_avg else 0 end;
  new.streak_days := case when tg_op='UPDATE' then old.streak_days else 0 end;
  return new;
end $$;

create function portal_internal.credit_activity() returns trigger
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
    -- Match v3.3.7's study modules and labs. Overview pages earn nothing.
    if new.item_key !~ '^(pti:(m(0[1-9]|10)|lab-pti)|k3:(k0[1-5]|lab-k3)|sbd:(s(0[1-9]|1[0-4])|lab-erd)|algopro:(ap0[1-9]|lab-algopro)|so:(so(0[1-9]|10)|lab-so)|arkom:(ak(0[1-9]|10)|lab-arkom)|matdis:(md0[1-8]|lab-matdis)|desain:(dg0[1-6]|lab-dgm)|bindo:(bi0[1-8]|lab-bindo))$'
      then return null; end if;
  elsif tg_table_name='quiz_attempts' then
    bank := case new.course_id when 'pti' then 41 when 'k3' then 25 when 'sbd' then 74
      when 'algopro' then 36 when 'so' then 40 when 'arkom' then 40
      when 'matdis' then 32 when 'desain' then 24 when 'bindo' then 32 end;
    if bank is null or new.total not in (10,20,bank)
       or new.score <> floor((new.correct::float8 / new.total)*100 + 0.5)
       or not isfinite(new.taken_at) then
      raise exception 'Inconsistent quiz result' using errcode='23514';
    end if;
  else raise exception 'Unexpected source'; end if;

  -- Always serialize on the same profile first. An award and its projection commit together.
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
revoke all on function portal_internal.guard_profile(), portal_internal.credit_activity()
  from public,anon,authenticated,service_role;

-- Do not modify event trigger code or its owner.
revoke execute on function public.rls_auto_enable(), public.touch_updated_at()
  from public,anon,authenticated,service_role;
alter function public.touch_updated_at() set search_path='';

create or replace view public.class_leaderboard with (security_invoker=true,security_barrier=true) as
  select r.display_name,r.xp_weekly,r.xp_total,r.best_avg::numeric(5,2) as best_avg,
    r.streak_days,r.updated_at from portal_internal.ranking() r;
revoke all on public.class_leaderboard from public,anon,authenticated,service_role;
grant select on public.class_leaderboard to authenticated;

lock table public.profiles,public.user_progress,public.quiz_attempts in share row exclusive mode;
insert into portal_internal.credits(user_id,total,weekly,week_start,modules,best)
select p.user_id,p.xp_total,p.xp_weekly,date_trunc('week',p.updated_at at time zone 'Asia/Jakarta')::date,
  array(select u.item_key from public.user_progress u where u.user_id=p.user_id and u.item_kind='done'),
  coalesce((select jsonb_object_agg(q.course_id,q.best) from
    (select a.course_id,max(a.score) best from public.quiz_attempts a where a.user_id=p.user_id group by a.course_id) q),'{}'::jsonb)
from public.profiles p;

create trigger portal_guard_profile before insert or update on public.profiles
  for each row execute function portal_internal.guard_profile();
create trigger portal_progress_credit after insert or update on public.user_progress
  for each row when (new.item_kind='done') execute function portal_internal.credit_activity();
create trigger portal_quiz_credit after insert on public.quiz_attempts
  for each row execute function portal_internal.credit_activity();

revoke all on public.profiles,public.user_progress,public.quiz_attempts from public,anon,authenticated;
grant select on public.profiles,public.user_progress,public.quiz_attempts to authenticated;
grant insert(user_id,display_name,leaderboard_opt_in,xp_total,xp_weekly,theme,read_mode,updated_at),
      update(user_id,display_name,leaderboard_opt_in,xp_total,xp_weekly,theme,read_mode,updated_at)
      on public.profiles to authenticated;
grant insert(user_id,item_kind,item_key,item_value,updated_at),
      update(user_id,item_kind,item_key,item_value,updated_at) on public.user_progress to authenticated;
grant insert(user_id,course_id,score,correct,total,taken_at) on public.quiz_attempts to authenticated;
do $check$
begin
  if has_table_privilege('authenticated','public.class_leaderboard','DELETE')
     or has_any_column_privilege('authenticated','public.class_leaderboard','INSERT,UPDATE')
     or has_table_privilege('anon','public.class_leaderboard','SELECT')
     or not has_table_privilege('authenticated','public.class_leaderboard','SELECT')
     or has_schema_privilege('authenticated','portal_internal','USAGE')
     or has_schema_privilege('anon','portal_internal','USAGE')
     or has_function_privilege('anon','public.rls_auto_enable()','EXECUTE')
     or has_function_privilege('authenticated','public.rls_auto_enable()','EXECUTE')
     or exists (select from information_schema.views where table_schema='public'
         and table_name='class_leaderboard' and (is_updatable='YES' or is_insertable_into='YES'))
     or exists (select from public.profiles p left join portal_internal.credits c using(user_id)
        where p.xp_total is distinct from c.total or p.xp_weekly is distinct from c.weekly)
  then raise exception 'Portal privilege or balance invariant failed'; end if;
end $check$;
notify pgrst, 'reload schema';
