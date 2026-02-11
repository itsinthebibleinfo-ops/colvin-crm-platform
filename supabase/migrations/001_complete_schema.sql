create extension if not exists "pgcrypto";

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  external_id text unique,
  full_name text not null,
  email text,
  phone text,
  source text,
  status text not null default 'lead' check (status in ('lead', 'customer', 'lost')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contacts_email_idx on contacts(email);
create index if not exists contacts_phone_idx on contacts(phone);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references contacts(id) on delete cascade,
  channel text not null check (channel in ('sms', 'email', 'call', 'note')),
  direction text not null check (direction in ('inbound', 'outbound', 'internal')),
  body text not null,
  external_id text,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_contact_id_idx on contact_messages(contact_id);

create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_contacts_updated_at on contacts;
create trigger set_contacts_updated_at
before update on contacts
for each row execute function set_updated_at();
