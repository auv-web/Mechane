-- Run this in the Supabase SQL editor to create the likes table

create table if not exists public.code_bit_likes (
  id uuid default gen_random_uuid() primary key,
  code_bit_id text not null,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default now()
);

-- Ensure a user can only like a code bit once
alter table public.code_bit_likes add constraint unique_code_bit_user unique (code_bit_id, user_id);

alter table public.code_bit_likes enable row level security;

drop policy if exists "Likes are viewable by everyone." on public.code_bit_likes;
create policy "Likes are viewable by everyone." on public.code_bit_likes
  for select using (true);

drop policy if exists "Users can insert their own likes." on public.code_bit_likes;
create policy "Users can insert their own likes." on public.code_bit_likes
  for insert with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own likes." on public.code_bit_likes;
create policy "Users can delete their own likes." on public.code_bit_likes
  for delete using (auth.uid() = user_id);
