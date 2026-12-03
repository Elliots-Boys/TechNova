create table if not exists public.technova_ai_conversations (
  user_id uuid not null references auth.users(id) on delete cascade,
  chat_id text not null check (char_length(chat_id) between 1 and 80),
  title text not null default 'New chat' check (char_length(title) between 1 and 80),
  messages jsonb not null default '[]'::jsonb check (jsonb_typeof(messages) = 'array'),
  project_id text not null default 'general' check (char_length(project_id) between 1 and 80),
  pinned boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, chat_id)
);
create index if not exists technova_ai_conversations_user_updated_idx
  on public.technova_ai_conversations (user_id, updated_at desc);

create table if not exists public.technova_ai_projects (
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id text not null check (char_length(project_id) between 1 and 80),
  name text not null check (char_length(name) between 1 and 50),
  updated_at timestamptz not null default now(),
  primary key (user_id, project_id)
);

create table if not exists public.technova_ai_memories (
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null check (char_length(trim(content)) between 1 and 300),
  created_at timestamptz not null default now(),
  primary key (user_id, content)
);

alter table public.technova_ai_conversations enable row level security;
alter table public.technova_ai_projects enable row level security;
alter table public.technova_ai_memories enable row level security;

drop policy if exists "Users can read their own TechNova AI conversations" on public.technova_ai_conversations;
create policy "Users can read their own TechNova AI conversations" on public.technova_ai_conversations for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can insert their own TechNova AI conversations" on public.technova_ai_conversations;
create policy "Users can insert their own TechNova AI conversations" on public.technova_ai_conversations for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update their own TechNova AI conversations" on public.technova_ai_conversations;
create policy "Users can update their own TechNova AI conversations" on public.technova_ai_conversations for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own TechNova AI conversations" on public.technova_ai_conversations;
create policy "Users can delete their own TechNova AI conversations" on public.technova_ai_conversations for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "Users can read their own TechNova AI projects" on public.technova_ai_projects;
create policy "Users can read their own TechNova AI projects" on public.technova_ai_projects for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can insert their own TechNova AI projects" on public.technova_ai_projects;
create policy "Users can insert their own TechNova AI projects" on public.technova_ai_projects for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update their own TechNova AI projects" on public.technova_ai_projects;
create policy "Users can update their own TechNova AI projects" on public.technova_ai_projects for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own TechNova AI projects" on public.technova_ai_projects;
create policy "Users can delete their own TechNova AI projects" on public.technova_ai_projects for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "Users can read their own TechNova AI memories" on public.technova_ai_memories;
create policy "Users can read their own TechNova AI memories" on public.technova_ai_memories for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can insert their own TechNova AI memories" on public.technova_ai_memories;
create policy "Users can insert their own TechNova AI memories" on public.technova_ai_memories for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update their own TechNova AI memories" on public.technova_ai_memories;
create policy "Users can update their own TechNova AI memories" on public.technova_ai_memories for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own TechNova AI memories" on public.technova_ai_memories;
create policy "Users can delete their own TechNova AI memories" on public.technova_ai_memories for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.technova_ai_conversations to authenticated;
grant select, insert, update, delete on public.technova_ai_projects to authenticated;
grant select, insert, update, delete on public.technova_ai_memories to authenticated;
