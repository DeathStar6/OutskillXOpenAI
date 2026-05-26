create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  input_text text not null,
  simplified_output jsonb not null,
  quiz_output jsonb not null,
  flashcards_output jsonb not null,
  revision_plan jsonb not null,
  created_at timestamp with time zone not null default now()
);

alter table public.study_sessions enable row level security;

grant select, insert, update, delete on public.study_sessions to authenticated;

create index if not exists study_sessions_user_id_created_at_idx
  on public.study_sessions (user_id, created_at desc);

drop policy if exists "Users can read their own study sessions"
  on public.study_sessions;
create policy "Users can read their own study sessions"
  on public.study_sessions
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own study sessions"
  on public.study_sessions;
create policy "Users can insert their own study sessions"
  on public.study_sessions
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own study sessions"
  on public.study_sessions;
create policy "Users can update their own study sessions"
  on public.study_sessions
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own study sessions"
  on public.study_sessions;
create policy "Users can delete their own study sessions"
  on public.study_sessions
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
