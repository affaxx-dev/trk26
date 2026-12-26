-- Skema Cloud DB (PostgreSQL / Supabase) untuk Portal Belajar TI — Fase 4
-- Hanya untuk instalasi kosong. Lanjutkan dengan supabase/migrations secara berurutan.
-- Jangan jalankan ulang di produksi. Lihat DEPLOY_DAN_CLOUD_SYNC.md.
do $bootstrap$
begin
  if to_regclass('public.profiles') is not null or to_regclass('public.class_leaderboard') is not null then
    raise exception 'Existing portal detected. Apply pending migrations only.';
  end if;
end $bootstrap$;

-- Opsional (bila ingin membatasi pendaftaran hanya email kampus @mhs.polines.ac.id):
-- Buat Database Trigger pada auth.users BEFORE INSERT yang menolak email non-@mhs.polines.ac.id,
-- atau validasi domain pada kebijakan RLS memakai: (auth.jwt() ->> 'email') LIKE '%@mhs.polines.ac.id'.

create extension if not exists pgcrypto;

-- 1. Tabel Profil Pengguna
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 40),
  theme text not null default 'light' check (theme in ('light','paper','mint','dark','nord','obsidian')),
  read_mode text not null default 'summary' check (read_mode in ('summary','detail')),
  updated_at timestamptz not null default now()
);

-- 2. Tabel Progres Belajar per Item (done, review, flashcard, note)
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_kind text not null check (item_kind in ('done','review','flashcard','note')),
  item_key text not null check (item_key ~ '^[a-zA-Z0-9_-]{1,32}:[a-zA-Z0-9_-]{1,64}(:[0-9]{1,4})?$'),
  item_value jsonb not null,
  updated_at timestamptz not null default now(),
  constraint user_progress_note_len check (
    item_kind <> 'note' or char_length(item_value::text) <= 5500
  ),
  constraint user_progress_unique unique (user_id, item_kind, item_key)
);

create index if not exists idx_user_progress_user on public.user_progress (user_id);
create index if not exists idx_user_progress_updated on public.user_progress (user_id, updated_at desc);

-- 3. Tabel Riwayat Latihan / Simulasi Ujian
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null check (course_id ~ '^[a-z0-9_-]{1,32}$'),
  score integer not null check (score between 0 and 100),
  correct integer not null check (correct >= 0 and correct <= 1000),
  total integer not null check (total between 1 and 1000 and correct <= total),
  taken_at timestamptz not null default now()
);

create index if not exists idx_quiz_attempts_user_course on public.quiz_attempts (user_id, course_id, taken_at desc);

-- Trigger updated_at otomatis
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path=''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
revoke execute on function public.touch_updated_at() from public,anon,authenticated,service_role;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_user_progress_updated_at on public.user_progress;
create trigger trg_user_progress_updated_at
  before update on public.user_progress
  for each row execute function public.touch_updated_at();

-- Row Level Security (RLS): pengguna hanya boleh mengakses datanya sendiri
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_attempts enable row level security;

-- Kebijakan profiles
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = user_id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = user_id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = user_id);

-- Kebijakan user_progress
create policy "progress_select_own" on public.user_progress
  for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.user_progress
  for insert with check (auth.uid() = user_id);
create policy "progress_update_own" on public.user_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "progress_delete_own" on public.user_progress
  for delete using (auth.uid() = user_id);

-- Kebijakan quiz_attempts
create policy "attempts_select_own" on public.quiz_attempts
  for select using (auth.uid() = user_id);
create policy "attempts_insert_own" on public.quiz_attempts
  for insert with check (auth.uid() = user_id);
create policy "attempts_delete_own" on public.quiz_attempts
  for delete using (auth.uid() = user_id);


-- Leaderboard opt-in; core tables stay owner-only under the RLS policies above.
alter table public.profiles add column if not exists leaderboard_opt_in boolean not null default false;
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists xp_weekly integer not null default 0 check (xp_weekly >= 0);
alter table public.profiles add column if not exists xp_total integer not null default 0 check (xp_total >= 0);
alter table public.profiles add column if not exists best_avg numeric(5,2) not null default 0 check (best_avg between 0 and 100);
alter table public.profiles add column if not exists streak_days integer not null default 0 check (streak_days >= 0);
create or replace view public.class_leaderboard with (security_barrier = true, security_invoker = false) as
 select left(coalesce(nullif(trim(display_name),''), 'Mahasiswa TI'), 40) as display_name, xp_weekly, xp_total, best_avg, streak_days, updated_at
 from public.profiles where leaderboard_opt_in = true offset 0;
-- Fail closed until the migration grants exactly the v3.3.7 client contract.
revoke all on public.class_leaderboard from anon, public, authenticated, service_role;
revoke all on public.profiles,public.user_progress,public.quiz_attempts from public,anon,authenticated;
