-- Leads captured by every form on the site (blueprint section 10 / 12).
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('contact','proposal','audit','apply','speaking')),
  name text not null,
  email text not null,
  phone text not null,
  company text,
  team_size text,
  interest text,
  message text,
  utm_source text,
  utm_campaign text,
  page_url text,
  status text not null default 'new' check (status in ('new','contacted','won','lost')),
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Row Level Security on, with no public policies: only the server (service role) can read or write.
alter table public.leads enable row level security;
