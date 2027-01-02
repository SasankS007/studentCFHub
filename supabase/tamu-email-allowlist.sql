-- TAMU email allowlist for Supabase Auth.
--
-- Apply this file in the Supabase SQL editor (or with psql) for the hub project.
-- It cannot be applied from this repo without project access.
--
-- After the SQL succeeds:
--   1. Open Authentication → Hooks.
--   2. Enable Before User Created.
--   3. Choose Postgres, schema public, function hook_restrict_signup_to_tamu_email.
--
-- The auth.users trigger below is a second check. It takes effect as soon as
-- this SQL is applied, so a direct Auth API signup cannot bypass the client
-- @tamu.edu allowlist even if the hook is not enabled yet.
--
-- Keep public.allowed_signup_email_domains in sync with
-- src/lib/tamuAllowlist.ts. Alumni or sister-campus domains can be inserted
-- here later.

create table if not exists public.allowed_signup_email_domains (
  domain text primary key,
  created_at timestamptz not null default now()
);

alter table public.allowed_signup_email_domains enable row level security;

revoke all on table public.allowed_signup_email_domains
  from public, anon, authenticated;

grant select on table public.allowed_signup_email_domains
  to supabase_auth_admin;

insert into public.allowed_signup_email_domains (domain)
values ('tamu.edu')
on conflict (domain) do nothing;

create or replace function public.is_allowed_signup_email(email text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    email is not null
    and position('@' in email) > 1
    and position('@' in substr(email, position('@' in email) + 1)) = 0
    and exists (
      select 1
      from public.allowed_signup_email_domains as d
      where d.domain = lower(split_part(email, '@', 2))
    );
$$;

revoke all on function public.is_allowed_signup_email(text)
  from public, anon, authenticated;

grant execute on function public.is_allowed_signup_email(text)
  to supabase_auth_admin;

-- Before User Created hook. Enable it in Authentication → Hooks after applying.
create or replace function public.hook_restrict_signup_to_tamu_email(event jsonb)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  signup_email text;
begin
  signup_email := event -> 'user' ->> 'email';

  if public.is_allowed_signup_email(signup_email) then
    return '{}'::jsonb;
  end if;

  return jsonb_build_object(
    'error',
    jsonb_build_object(
      'http_code', 403,
      'message', 'Only @tamu.edu email addresses may sign up.'
    )
  );
end;
$$;

grant usage on schema public to supabase_auth_admin;

grant execute
  on function public.hook_restrict_signup_to_tamu_email(jsonb)
  to supabase_auth_admin;

revoke execute
  on function public.hook_restrict_signup_to_tamu_email(jsonb)
  from authenticated, anon, public;

-- Defense in depth: reject non-TAMU rows even if the hook is not enabled.
create or replace function public.enforce_tamu_email_on_auth_users()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_allowed_signup_email(new.email) then
    raise exception 'Only @tamu.edu email addresses may sign up.'
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_tamu_email_on_auth_users()
  from public, anon, authenticated;

drop trigger if exists enforce_tamu_email_on_auth_users on auth.users;

create trigger enforce_tamu_email_on_auth_users
  before insert or update of email on auth.users
  for each row
  execute function public.enforce_tamu_email_on_auth_users();
