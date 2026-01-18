-- Task 1.1: Supabase tables + RLS (plans / steps / step_notes)
-- Run this in Supabase SQL Editor.

-- Ensure UUID generation is available (Supabase usually has pgcrypto enabled).
create extension if not exists "pgcrypto";

-- 1) Tables
create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  goal text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.steps (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.plans (id) on delete cascade,
  "order" int not null,
  title text not null,
  explanation text not null
);

create unique index if not exists steps_plan_id_order_key
  on public.steps (plan_id, "order");

create table if not exists public.step_notes (
  id uuid primary key default gen_random_uuid(),
  step_id uuid not null references public.steps (id) on delete cascade,
  content text not null default ''
);

-- 2) RLS
alter table public.plans enable row level security;
alter table public.steps enable row level security;
alter table public.step_notes enable row level security;

-- plans: only owner
drop policy if exists "plans_select_own" on public.plans;
create policy "plans_select_own"
on public.plans
for select
to authenticated
using (user_id = auth.uid());

drop policy if exists "plans_insert_own" on public.plans;
create policy "plans_insert_own"
on public.plans
for insert
to authenticated
with check (user_id = auth.uid());

drop policy if exists "plans_update_own" on public.plans;
create policy "plans_update_own"
on public.plans
for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

drop policy if exists "plans_delete_own" on public.plans;
create policy "plans_delete_own"
on public.plans
for delete
to authenticated
using (user_id = auth.uid());

-- steps: access through owning plan
drop policy if exists "steps_select_own" on public.steps;
create policy "steps_select_own"
on public.steps
for select
to authenticated
using (
  exists (
    select 1
    from public.plans p
    where p.id = steps.plan_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "steps_insert_own" on public.steps;
create policy "steps_insert_own"
on public.steps
for insert
to authenticated
with check (
  exists (
    select 1
    from public.plans p
    where p.id = steps.plan_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "steps_update_own" on public.steps;
create policy "steps_update_own"
on public.steps
for update
to authenticated
using (
  exists (
    select 1
    from public.plans p
    where p.id = steps.plan_id
      and p.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.plans p
    where p.id = steps.plan_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "steps_delete_own" on public.steps;
create policy "steps_delete_own"
on public.steps
for delete
to authenticated
using (
  exists (
    select 1
    from public.plans p
    where p.id = steps.plan_id
      and p.user_id = auth.uid()
  )
);

-- step_notes: access through owning step -> plan
drop policy if exists "step_notes_select_own" on public.step_notes;
create policy "step_notes_select_own"
on public.step_notes
for select
to authenticated
using (
  exists (
    select 1
    from public.steps s
    join public.plans p on p.id = s.plan_id
    where s.id = step_notes.step_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "step_notes_insert_own" on public.step_notes;
create policy "step_notes_insert_own"
on public.step_notes
for insert
to authenticated
with check (
  exists (
    select 1
    from public.steps s
    join public.plans p on p.id = s.plan_id
    where s.id = step_notes.step_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "step_notes_update_own" on public.step_notes;
create policy "step_notes_update_own"
on public.step_notes
for update
to authenticated
using (
  exists (
    select 1
    from public.steps s
    join public.plans p on p.id = s.plan_id
    where s.id = step_notes.step_id
      and p.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.steps s
    join public.plans p on p.id = s.plan_id
    where s.id = step_notes.step_id
      and p.user_id = auth.uid()
  )
);

drop policy if exists "step_notes_delete_own" on public.step_notes;
create policy "step_notes_delete_own"
on public.step_notes
for delete
to authenticated
using (
  exists (
    select 1
    from public.steps s
    join public.plans p on p.id = s.plan_id
    where s.id = step_notes.step_id
      and p.user_id = auth.uid()
  )
);

