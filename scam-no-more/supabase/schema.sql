-- Run this entire file in Supabase Dashboard -> SQL Editor.
create table if not exists public.scans (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 input_text text not null, risk_score integer not null check (risk_score between 0 and 100),
 risk_level text not null check (risk_level in ('Low','Medium','High')), verdict text not null,
 result jsonb not null default '{}'::jsonb, created_at timestamptz not null default now()
);
create index if not exists scans_user_created_idx on public.scans(user_id,created_at desc);
alter table public.scans enable row level security;
drop policy if exists "Users can read their own scans" on public.scans;
create policy "Users can read their own scans" on public.scans for select using(auth.uid()=user_id);
drop policy if exists "Users can insert their own scans" on public.scans;
create policy "Users can insert their own scans" on public.scans for insert with check(auth.uid()=user_id);

create table if not exists public.saved_reports (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 scan_id uuid not null references public.scans(id) on delete cascade, created_at timestamptz not null default now(),
 unique(user_id,scan_id)
);
alter table public.saved_reports enable row level security;
drop policy if exists "Users manage their saved reports" on public.saved_reports;
create policy "Users manage their saved reports" on public.saved_reports for all using(auth.uid()=user_id) with check(auth.uid()=user_id);

create table if not exists public.report_feedback (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 scan_id uuid not null references public.scans(id) on delete cascade,
 rating text not null check(rating in ('correct','incorrect')), comment text not null default '', created_at timestamptz not null default now(),
 unique(user_id,scan_id)
);
alter table public.report_feedback enable row level security;
drop policy if exists "Users manage their report feedback" on public.report_feedback;
create policy "Users manage their report feedback" on public.report_feedback for all using(auth.uid()=user_id) with check(auth.uid()=user_id);

create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '', updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "Users manage their own profile" on public.profiles;
create policy "Users manage their own profile" on public.profiles for all using(auth.uid()=id) with check(auth.uid()=id);
