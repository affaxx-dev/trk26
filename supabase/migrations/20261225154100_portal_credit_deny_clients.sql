-- Enforce a second barrier even if a future permissive policy or grant is added.
-- Trigger owner retains internal access. No change to public profile policies.
set local lock_timeout='1200ms';
create policy credits_no_client_access on portal_internal.credits
  as restrictive for all to anon,authenticated using(false) with check(false);