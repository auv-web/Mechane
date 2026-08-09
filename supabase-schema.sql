-- Schema for Mechane User Profiles

-- Create a table for public profiles if it doesn't exist
create table if not exists public.profiles (
  id uuid references auth.users not null primary key,
  updated_at timestamp with time zone,
  xp integer default 0,
  streak integer default 0,
  inventory text[] default '{}',
  username text
);

-- Safely add columns if the table already existed but was missing them
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='streak') THEN
        ALTER TABLE public.profiles ADD COLUMN streak integer default 0;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='xp') THEN
        ALTER TABLE public.profiles ADD COLUMN xp integer default 0;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='inventory') THEN
        ALTER TABLE public.profiles ADD COLUMN inventory text[] default '{}';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='username') THEN
        ALTER TABLE public.profiles ADD COLUMN username text;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='avatar_url') THEN
        ALTER TABLE public.profiles ADD COLUMN avatar_url text;
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='profiles' AND column_name='last_completed_date') THEN
        ALTER TABLE public.profiles ADD COLUMN last_completed_date text;
    END IF;
END $$;

-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;

drop policy if exists "Public profiles are viewable by everyone." on public.profiles;
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

drop policy if exists "Users can insert their own profile." on public.profiles;
create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "Users can update own profile." on public.profiles;
create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "Users can delete own profile." on public.profiles;
create policy "Users can delete own profile." on public.profiles
  for delete using (auth.uid() = id);

-- Set up realtime!
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table public.profiles;

-- Set up triggers to automatically create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, xp, streak, inventory)
  values (new.id, 0, 0, '{}')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
-- Schema for Code Bits Likes
create table if not exists public.code_bit_likes (
  id uuid default gen_random_uuid() primary key,
  code_bit_id text not null,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default now()
);

-- Ensure a user can only like a code bit once
DO $
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'unique_code_bit_user'
    ) THEN
        ALTER TABLE public.code_bit_likes ADD CONSTRAINT unique_code_bit_user UNIQUE (code_bit_id, user_id);
    END IF;
END $;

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
create table if not exists public.code_bits (
  id text primary key,
  title text not null,
  language text not null,
  code text not null,
  author text not null,
  date text not null,
  created_at timestamp with time zone default now()
);
alter table public.code_bits enable row level security;
drop policy if exists "Code bits are viewable by everyone." on public.code_bits;
create policy "Code bits are viewable by everyone." on public.code_bits for select using (true);
drop policy if exists "Users can insert code bits." on public.code_bits;
create policy "Users can insert code bits." on public.code_bits for insert with check (true); -- ideally auth.uid()

create table if not exists public.code_bit_comments (
  id text primary key,
  code_bit_id text references public.code_bits(id) on delete cascade not null,
  author text not null,
  text text not null,
  date text not null,
  created_at timestamp with time zone default now()
);
alter table public.code_bit_comments enable row level security;
drop policy if exists "Comments are viewable by everyone." on public.code_bit_comments;
create policy "Comments are viewable by everyone." on public.code_bit_comments for select using (true);
drop policy if exists "Users can insert comments." on public.code_bit_comments;
create policy "Users can insert comments." on public.code_bit_comments for insert with check (true);
create table if not exists public.code_bits (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  language text not null,
  code text not null,
  author_id uuid references auth.users not null,
  author_name text not null,
  created_at timestamp with time zone default now()
);

alter table public.code_bits enable row level security;
drop policy if exists "Code bits are viewable by everyone." on public.code_bits;
create policy "Code bits are viewable by everyone." on public.code_bits for select using (true);

drop policy if exists "Users can insert code bits." on public.code_bits;
create policy "Users can insert code bits." on public.code_bits for insert with check (auth.uid() = author_id);

drop policy if exists "Users can delete their own code bits." on public.code_bits;
create policy "Users can delete their own code bits." on public.code_bits for delete using (auth.uid() = author_id);
