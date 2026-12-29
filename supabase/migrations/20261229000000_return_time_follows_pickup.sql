-- =====================================================================
-- The return time follows the pick-up time (2026-12-29)
--
-- Owner, 29 Dec 2026: "the dues should sync with pickup time for 24 hours",
-- then "make the site sync return time with pickup automatically". A rental
-- is due back 24 hours (times the days) after the car actually went out: a
-- Gran Max booked for 10:00am went out at 10:35am, so it was due at 10:35am.
--
-- - When a booking's pick-up time changes and the same update doesn't set
--   the return itself, the return moves by the same amount, so the rental
--   keeps its length: 24-hour blocks stay 24-hour blocks, 1 day 12 hours
--   stays 1 day 12 hours. A booking without both times gets its return at
--   the pick-up time, on the return day.
-- - An update that sets the return too (Edit Dates & Times with both
--   changed, a customer's new checkout time) or moves the pick-up date is
--   left as it is.
-- - Admins mark a car Picked Up with the time it went out (the website sends
--   it with the status); bubatrent_admin_pickup_before_signing takes the time
--   as well.
-- - Signed agreements keep the times the customer signed.
-- =====================================================================

begin;

create or replace function public.bubatrent_sync_return_time()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_return timestamp;
begin
  if new.pickup_time is null
     or new.pickup_time is not distinct from old.pickup_time
     or new.return_time is distinct from old.return_time
     or new.return_date is distinct from old.return_date
     or new.pickup_date is distinct from old.pickup_date then
    return new;
  end if;

  if old.pickup_time is null or old.return_time is null then
    new.return_time := new.pickup_time;
  else
    v_return := (old.return_date + old.return_time) + (new.pickup_time - old.pickup_time);
    new.return_date := v_return::date;
    new.return_time := v_return::time;
  end if;
  return new;
end;
$$;

-- Runs after bubatrent_protect_booking (names fire in order), which keeps
-- customers from changing the times at all.
drop trigger if exists bubatrent_sync_return_time on public.bubatrent_booking_bookings;
create trigger bubatrent_sync_return_time
  before update of pickup_time on public.bubatrent_booking_bookings
  for each row execute function public.bubatrent_sync_return_time();

-- Picked up before signing, at the time the car went out
drop function if exists public.bubatrent_admin_pickup_before_signing(uuid, text);

create or replace function public.bubatrent_admin_pickup_before_signing(
  p_booking_id uuid,
  p_reason text,
  p_pickup_time time default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_booking public.bubatrent_booking_bookings := public.bubatrent_admin_lock_booking(p_booking_id);
  v_reason text := nullif(trim(coalesce(p_reason, '')), '');
begin
  if v_booking.status <> 'CONFIRMED' then
    raise exception 'Only a confirmed booking can be marked picked up.' using errcode = '22023';
  end if;
  if v_reason is null then
    raise exception 'Say why the car went out before the agreement was signed.' using errcode = '22023';
  end if;
  if coalesce(v_booking.full_payment_status, '') <> 'verified' then
    raise exception 'Cannot mark as picked up: verify the full rental payment first.'
      using errcode = '22023';
  end if;

  perform set_config('bubatrent.pickup_before_signing', 'on', true);
  update public.bubatrent_booking_bookings
     set status = 'PICKUP', pickup_time = coalesce(p_pickup_time, pickup_time)
   where id = p_booking_id;
  perform set_config('bubatrent.pickup_before_signing', '', true);

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  values (auth.uid(), 'PICKUP_BEFORE_SIGNING', 'booking', p_booking_id,
    jsonb_build_object('reason', v_reason, 'by', 'admin'));
end;
$$;

revoke all on function public.bubatrent_admin_pickup_before_signing(uuid, text, time) from public, anon;
grant execute on function public.bubatrent_admin_pickup_before_signing(uuid, text, time) to authenticated;

commit;
