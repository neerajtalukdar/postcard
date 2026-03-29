create table public.postcards (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.users(id) on delete cascade,
  recipient_email text not null,
  recipient_name text not null,
  recipient_address text not null,
  recipient_lat float8,
  recipient_lng float8,
  recipient_city text,
  recipient_country text,
  photo_url text not null,
  message text not null check (char_length(message) <= 300),
  stamp_type text not null check (stamp_type in ('india', 'usa', 'world')),
  sender_lat float8 not null,
  sender_lng float8 not null,
  sender_city text,
  sender_country text,
  distance_km float8 not null,
  delivery_days int not null,
  sent_at timestamptz not null default now(),
  deliver_at timestamptz not null,
  delivered_at timestamptz,
  status text not null default 'in_transit' check (status in ('in_transit', 'delivered')),
  queue_job_id text,
  share_token text not null unique,
  current_region text
);

alter table public.postcards enable row level security;

-- Sender can read and create their own postcards
create policy "Sender can read own postcards"
  on public.postcards for select
  using (auth.uid() = sender_id);

create policy "Sender can create postcards"
  on public.postcards for insert
  with check (auth.uid() = sender_id);

-- Storage bucket for photos
insert into storage.buckets (id, name, public) values ('postcard-photos', 'postcard-photos', true);

create policy "Authenticated users can upload photos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'postcard-photos');

create policy "Photos are publicly readable"
  on storage.objects for select
  using (bucket_id = 'postcard-photos');

create index postcards_sender_id_idx on public.postcards (sender_id, sent_at desc);
create index postcards_share_token_idx on public.postcards (share_token);
create index postcards_status_idx on public.postcards (status) where status = 'in_transit';
