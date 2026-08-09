-- Create the code bits table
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

-- Create the comments table
create table if not exists public.code_bit_comments (
  id uuid default gen_random_uuid() primary key,
  code_bit_id uuid references public.code_bits(id) on delete cascade not null,
  author_name text not null,
  text text not null,
  created_at timestamp with time zone default now()
);

alter table public.code_bit_comments enable row level security;
drop policy if exists "Comments are viewable by everyone." on public.code_bit_comments;
create policy "Comments are viewable by everyone." on public.code_bit_comments for select using (true);

drop policy if exists "Users can insert comments." on public.code_bit_comments;
create policy "Users can insert comments." on public.code_bit_comments for insert with check (true);
