-- Run this in the Supabase SQL editor to create the likes table

create table if not exists public.code_bit_likes (
  id uuid default gen_random_uuid() primary key,
  code_bit_id text not null,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default now()
);

-- Safely add the unique constraint if it doesn't already exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'unique_code_bit_user'
    ) THEN
        ALTER TABLE public.code_bit_likes ADD CONSTRAINT unique_code_bit_user UNIQUE (code_bit_id, user_id);
    END IF;
END $$;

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
