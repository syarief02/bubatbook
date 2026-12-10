-- Alternative number for a customer (admins only)
--
-- Some customers use a second WhatsApp: another number, or a WhatsApp
-- @username that hides the number (e.g. a customer whose main number has
-- disappearing messages on). Admins keep it on the customer record, with a
-- flag for the chat to message them on. The agreement and invoice keep the
-- main phone.

begin;

alter table public.bubatrent_booking_profiles
  add column if not exists alt_phone text,
  add column if not exists alt_phone_preferred boolean not null default false;

alter table public.bubatrent_booking_profiles
  drop constraint if exists bubatrent_profiles_alt_phone_len;
alter table public.bubatrent_booking_profiles
  add constraint bubatrent_profiles_alt_phone_len
  check (alt_phone is null or char_length(alt_phone) between 3 and 40);

comment on column public.bubatrent_booking_profiles.alt_phone is
  'Alternative number from an admin: a phone number (+60...) or a WhatsApp @username.';
comment on column public.bubatrent_booking_profiles.alt_phone_preferred is
  'Message the customer on the alternative number rather than the main phone.';

-- Only admins set it; customers can't change it on their own profile.
create or replace function public.bubatrent_protect_alt_phone()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if current_user in ('anon', 'authenticated') and not public.bubatrent_is_admin() then
    if tg_op = 'INSERT' then
      new.alt_phone := null;
      new.alt_phone_preferred := false;
    elsif new.alt_phone is distinct from old.alt_phone
       or new.alt_phone_preferred is distinct from old.alt_phone_preferred then
      raise exception 'Only admins can change the alternative number' using errcode = '42501';
    end if;
  end if;

  new.alt_phone := nullif(btrim(new.alt_phone), '');
  if new.alt_phone is null then
    new.alt_phone_preferred := false;
  end if;
  return new;
end;
$$;

drop trigger if exists bubatrent_protect_alt_phone on public.bubatrent_booking_profiles;
create trigger bubatrent_protect_alt_phone
  before insert or update on public.bubatrent_booking_profiles
  for each row execute function public.bubatrent_protect_alt_phone();

commit;
