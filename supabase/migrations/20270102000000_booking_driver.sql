-- =====================================================================
-- Authorised driver on a booking (2027-01-02)
--
-- Owner, 2 Jan 2027: a customer's son signs the agreement as the renter,
-- while the customer himself drives ("The agreement will be signed by his
-- son. Even tho the driver is different"). The agreement only had the
-- renter, so the driver is now kept on the booking and shown on the
-- agreement as the authorised driver:
--
-- - driver_name, driver_ic, driver_licence (free text, e.g. "Lesen D +
--   GDL D, sah hingga 30/07/2027") and driver_set_at on the booking. No
--   driver = the renter drives, as before.
-- - bubatrent_admin_set_booking_driver(booking, name, ic, licence): staff
--   set or change the driver from the booking page; an empty name clears
--   it. Logged as SET_DRIVER.
-- - The agreement shows the driver from the booking. One set after the
--   agreement was signed shows as added after signing, with the date.
-- =====================================================================

begin;

alter table public.bubatrent_booking_bookings
  add column if not exists driver_name text,
  add column if not exists driver_ic text,
  add column if not exists driver_licence text,
  add column if not exists driver_set_at timestamptz;

create or replace function public.bubatrent_admin_set_booking_driver(
  p_booking_id uuid,
  p_name text,
  p_ic text default null,
  p_licence text default null
)
returns public.bubatrent_booking_bookings
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_booking public.bubatrent_booking_bookings := public.bubatrent_admin_lock_booking(p_booking_id);
  v_name text := nullif(trim(coalesce(p_name, '')), '');
  v_ic text := nullif(trim(coalesce(p_ic, '')), '');
  v_licence text := nullif(trim(coalesce(p_licence, '')), '');
  v_row public.bubatrent_booking_bookings;
begin
  if v_name is null and (v_ic is not null or v_licence is not null) then
    raise exception 'Enter the driver''s name.' using errcode = '22023';
  end if;

  update public.bubatrent_booking_bookings
     set driver_name = v_name,
         driver_ic = case when v_name is null then null else v_ic end,
         driver_licence = case when v_name is null then null else v_licence end,
         driver_set_at = case when v_name is null then null else now() end
   where id = v_booking.id
  returning * into v_row;

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  values (auth.uid(), 'SET_DRIVER', 'booking', v_booking.id,
    jsonb_build_object(
      'from', jsonb_build_object('name', v_booking.driver_name, 'ic', v_booking.driver_ic,
                                 'licence', v_booking.driver_licence),
      'to', jsonb_build_object('name', v_row.driver_name, 'ic', v_row.driver_ic,
                               'licence', v_row.driver_licence)));

  return v_row;
end;
$$;

revoke all on function public.bubatrent_admin_set_booking_driver(uuid, text, text, text) from public, anon;
grant execute on function public.bubatrent_admin_set_booking_driver(uuid, text, text, text) to authenticated;

commit;
