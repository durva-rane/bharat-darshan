-- Bharat Darshan: builds the whole database in a new, empty Supabase project.
-- Paste all of this into the SQL Editor and click Run, once. It contains no passwords or keys.
-- Everything runs as one step: if anything fails, nothing is changed.

begin;

-- Travel Journal: every row belongs to one signed-in user, and only that user can read or change it.
-- Ids are text because the app creates them in the browser; (user_id, id) is the key.

create table public.saved_items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  list text not null check (list in ('favourites', 'wishlist', 'visited')),
  ref text not null check (char_length(ref) between 1 and 120),
  created_at timestamptz not null default now(),
  primary key (user_id, list, ref)
);

create table public.itineraries (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 64),
  data jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.collections (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 64),
  name text not null check (char_length(name) between 1 and 60),
  description text check (char_length(description) <= 200),
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.collection_items (
  user_id uuid not null default auth.uid(),
  collection_id text not null,
  ref text not null check (char_length(ref) between 1 and 120),
  position integer not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, collection_id, ref),
  foreign key (user_id, collection_id) references public.collections (user_id, id) on delete cascade
);

create table public.notes (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 64),
  title text not null check (char_length(title) between 1 and 80),
  body text not null check (char_length(body) between 1 and 4000),
  place text check (char_length(place) <= 80),
  date date,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table public.photos (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null check (char_length(id) between 1 and 64),
  caption text not null check (char_length(caption) between 1 and 120),
  place text check (char_length(place) <= 80),
  storage_path text not null check (storage_path like user_id::text || '/%'),
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Owner-only access on every table. Guests (anon) get nothing.
do $$
declare t text;
begin
  foreach t in array array['saved_items', 'itineraries', 'collections', 'collection_items', 'notes', 'photos'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format(
      'create policy "Owners manage their own rows" on public.%I for all to authenticated
         using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))',
      t
    );
  end loop;
end $$;

-- Private photo bucket: images only, 8 MB each, one folder per user id.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('journal-photos', 'journal-photos', false, 8388608,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

create policy "Users read their own journal photos" on storage.objects
  for select to authenticated
  using (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users upload to their own journal folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users replace their own journal photos" on storage.objects
  for update to authenticated
  using (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users delete their own journal photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'journal-photos' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- A trip can be shared by an unguessable link. Anyone with the link may read that one trip
-- (through get_shared_trip), never the table itself. The owner can switch the link off.

alter table public.itineraries add column share_id text unique
  check (share_id is null or share_id ~ '^[0-9a-f]{32}$');

-- Owner-only: RLS on itineraries already limits the update to the caller's rows.
create function public.share_itinerary(trip_id text)
returns text
language sql
security invoker
set search_path = ''
as $$
  update public.itineraries
     set share_id = coalesce(share_id, replace(gen_random_uuid()::text, '-', ''))
   where id = trip_id and user_id = (select auth.uid())
  returning share_id;
$$;

create function public.unshare_itinerary(trip_id text)
returns void
language sql
security invoker
set search_path = ''
as $$
  update public.itineraries set share_id = null
   where id = trip_id and user_id = (select auth.uid());
$$;

-- Public read of exactly one shared trip. Returns only the trip itself, nothing about its owner.
create function public.get_shared_trip(share text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select data from public.itineraries
   where share_id = share and share is not null and share ~ '^[0-9a-f]{32}$'
   limit 1;
$$;

revoke all on function public.share_itinerary(text) from public, anon;
revoke all on function public.unshare_itinerary(text) from public, anon;
revoke all on function public.get_shared_trip(text) from public;
grant execute on function public.share_itinerary(text) to authenticated;
grant execute on function public.unshare_itinerary(text) to authenticated;
grant execute on function public.get_shared_trip(text) to anon, authenticated;

-- When a user's journal changes, send a contentless "changed" signal on their private
-- realtime topic "journal:<user id>". Their other open devices reload from the database.
-- No row data is broadcast, and only the owner may listen to their topic.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create function private.signal_journal_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  owner uuid := case when tg_op = 'DELETE' then old.user_id else new.user_id end;
begin
  perform realtime.send(
    jsonb_build_object('table', tg_table_name),
    'changed',
    'journal:' || owner::text,
    true
  );
  return null;
end;
$$;

do $$
declare t text;
begin
  foreach t in array array['saved_items', 'itineraries', 'collections', 'collection_items', 'notes', 'photos'] loop
    execute format(
      'create trigger signal_journal_change after insert or update or delete on public.%I
         for each row execute function private.signal_journal_change()',
      t
    );
  end loop;
end $$;

create policy "Users hear only their own journal signals" on realtime.messages
  for select to authenticated
  using (
    realtime.messages.extension = 'broadcast'
    and (select realtime.topic()) = 'journal:' || (select auth.uid())::text
  );

commit;
