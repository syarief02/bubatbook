-- =====================================================================
-- Pick-up and return times on bookings (2026-12-08)
--
-- Owner, 8 Dec 2026: a Veloz rental of 1 day and a half (pick-up 2pm Wed,
-- back 2am Fri) couldn't be entered, because the next customer picks the
-- car up on Fri and bookings blocked whole days. "Find a way to fix this.
-- Maybe add pickup and return time on the booking selection?"
--
-- - Bookings and signed agreements get pickup_time and return_time
--   (Malaysia time, optional). Old bookings keep none and work as before.
-- - Customers choose a pick-up time (7:00am to 11:00pm, half hours) when
--   they book; renting is in 24-hour blocks, so the return time is the same
--   time on the return day. Admins can set any times on the booking page.
-- - No double booking now compares times: a booking without a pick-up time
--   starts at 00:00 and one without a return time ends at midnight, exactly
--   the whole days blocked before. With both times known, a car can go back
--   at 2am and out again at 10am on the same day.
-- - The days of a booking (bubatrent_booking_days) count hours when both
--   times are set: 2pm Wed to 2am Fri is 1.5 days. The signed agreement
--   saves its rate over those days.
-- =====================================================================

begin;

alter table public.bubatrent_booking_bookings
  add column if not exists pickup_time time,
  add column if not exists return_time time;
alter table public.bubatrent_booking_rental_agreements
  add column if not exists pickup_time time,
  add column if not exists return_time time;

comment on column public.bubatrent_booking_bookings.pickup_time is
  'Pick-up time (Malaysia time) on pickup_date; null = not set (the whole day counts as booked)';
comment on column public.bubatrent_booking_bookings.return_time is
  'Return time (Malaysia time) on return_date; null = not set (booked until the end of the day)';

-- Same rule as before when times are missing, finer when both are known
alter table public.bubatrent_booking_bookings drop constraint bubatrent_bookings_no_overlap;
alter table public.bubatrent_booking_bookings add constraint bubatrent_bookings_no_overlap
  exclude using gist (
    car_id with =,
    tsrange(
      coalesce(car_since + time '00:00', pickup_date + coalesce(pickup_time, time '00:00')),
      return_date + coalesce(return_time, time '24:00'),
      '[)') with &&
  ) where (status = any (array['HOLD', 'DEPOSIT_PAID', 'CONFIRMED', 'PICKUP']));

-- Days of a booking: by the dates, or in hours when both times are set
create or replace function public.bubatrent_booking_days(p_booking public.bubatrent_booking_bookings)
returns numeric
language sql
immutable
set search_path = ''
as $$
  select case
    when p_booking.pickup_time is not null and p_booking.return_time is not null then
      round((extract(epoch from (p_booking.return_date + p_booking.return_time)
                              - (p_booking.pickup_date + p_booking.pickup_time)) / 86400)::numeric, 4)
    else (p_booking.return_date - p_booking.pickup_date)::numeric
  end;
$$;

grant execute on function public.bubatrent_booking_days(public.bubatrent_booking_bookings) to authenticated;

-- Customers choose a pick-up time when they book
drop function if exists public.bubatrent_create_hold_booking(uuid, date, date);

CREATE OR REPLACE FUNCTION public.bubatrent_create_hold_booking(p_car_id uuid, p_pickup date, p_return date, p_pickup_time time without time zone DEFAULT NULL::time without time zone)
 RETURNS bubatrent_booking_bookings
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Kuala_Lumpur')::date;
  v_profile public.bubatrent_booking_profiles;
  v_car public.bubatrent_booking_cars;
  v_days integer;
  v_quote jsonb;
  v_total numeric;
  v_booking public.bubatrent_booking_bookings;
begin
  if v_uid is null then
    raise exception 'Please log in to book.' using errcode = '28000';
  end if;

  select * into v_profile from public.bubatrent_booking_profiles where id = v_uid;
  if not found or not coalesce(v_profile.is_verified, false)
     or (v_profile.licence_expiry is not null and v_profile.licence_expiry < v_today) then
    raise exception 'Your account must be verified before booking.' using errcode = '42501';
  end if;
  if v_profile.bank_account_number is null then
    raise exception 'Please add your bank details in your profile before booking.'
      using errcode = '42501';
  end if;

  if p_pickup is null or p_return is null or p_return <= p_pickup then
    raise exception 'Return date must be after the pick-up date.' using errcode = '22023';
  end if;
  if p_pickup_time is not null
     and (p_pickup_time < time '07:00' or p_pickup_time > time '23:00'
          or extract(minute from p_pickup_time)::int % 30 <> 0 or extract(second from p_pickup_time) <> 0) then
    raise exception 'Choose a pick-up time between 7:00am and 11:00pm.' using errcode = '22023';
  end if;
  if p_pickup < v_today then
    raise exception 'Pick-up date cannot be in the past.' using errcode = '22023';
  end if;
  if p_return > (v_today + interval '6 months')::date then
    raise exception 'You can only book up to 6 months in advance.' using errcode = '22023';
  end if;

  select * into v_car from public.bubatrent_booking_cars where id = p_car_id;
  if not found then
    raise exception 'Car not found.' using errcode = 'P0002';
  end if;
  if v_car.is_available is false then
    raise exception 'This car is not available for booking right now.' using errcode = '22023';
  end if;

  -- Commercial vehicles (the panel vans): the driver needs a GDL that is
  -- valid until the return date
  if coalesce(v_car.requires_gdl, false) then
    if v_profile.gdl_expiry is null then
      raise exception 'This is a commercial vehicle: you need a valid GDL (Goods Driving Licence) to rent it. Add your GDL in Verify Account, then book again.'
        using errcode = '42501';
    elsif v_profile.gdl_expiry < p_return then
      raise exception 'Your GDL expires on %, before the return date. Renew it in Verify Account, or choose an earlier return date.',
        to_char(v_profile.gdl_expiry, 'DD/MM/YYYY')
        using errcode = '42501';
    end if;
  end if;

  -- Free dates held by abandoned checkouts and by deposits not verified in
  -- time.
  update public.bubatrent_booking_bookings
     set status = 'EXPIRED', updated_at = now()
   where status = 'HOLD' and hold_expires_at < now();
  perform public.bubatrent_release_unverified_deposits();

  -- Back at checkout for the same car and dates: carry on with that hold
  select * into v_booking
    from public.bubatrent_booking_bookings
   where user_id = v_uid and status = 'HOLD' and car_id = v_car.id
     and pickup_date = p_pickup and return_date = p_return
     and hold_expires_at >= now()
   order by created_at desc
   limit 1
   for update;
  if found then
    -- Same car and dates at another time: move the hold's times, unless the
    -- customer already signed the agreement (it shows the times they signed)
    if p_pickup_time is not null and v_booking.pickup_time is distinct from p_pickup_time
       and not exists (select 1 from public.bubatrent_booking_rental_agreements a
                        where a.booking_id = v_booking.id) then
      update public.bubatrent_booking_bookings
         set pickup_time = p_pickup_time, return_time = p_pickup_time, updated_at = now()
       where id = v_booking.id
      returning * into v_booking;
    end if;
    return v_booking;
  end if;

  -- Release this customer's other holds (one car at a time)
  update public.bubatrent_booking_bookings
     set status = 'CANCELLED', updated_at = now()
   where status = 'HOLD' and user_id = v_uid;

  v_days := p_return - p_pickup;
  v_quote := public.bubatrent_rental_quote(v_car.id, v_days);
  v_total := (v_quote->>'total')::numeric;

  begin
    insert into public.bubatrent_booking_bookings (
      car_id, user_id, pickup_date, return_date, pickup_time, return_time, total_price, deposit_amount,
      status, hold_expires_at, fleet_group_id, long_rental_discount
    ) values (
      v_car.id, v_uid, p_pickup, p_return, p_pickup_time, p_pickup_time, v_total, coalesce(v_car.fixed_deposit, greatest(100, ceil(v_total * 0.3))),
      'HOLD',
      least(now() + interval '24 hours', (p_pickup + 1)::timestamp at time zone 'Asia/Kuala_Lumpur'),
      v_car.fleet_group_id,
      (v_quote->>'long_discount')::numeric
    )
    returning * into v_booking;
  exception when exclusion_violation then
    raise exception 'Sorry, this car was just booked for those dates. Please choose different dates.'
      using errcode = 'P0001';
  end;

  return v_booking;
end;
$function$;

-- The signed agreement keeps the times and the rate over the real days
CREATE OR REPLACE FUNCTION public.bubatrent_sign_rental_agreement(p_booking_id uuid, p_signature_data text)
 RETURNS bubatrent_booking_rental_agreements
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_uid uuid := auth.uid();
  v_booking public.bubatrent_booking_bookings;
  v_car public.bubatrent_booking_cars;
  v_profile public.bubatrent_booking_profiles;
  v_agreement public.bubatrent_booking_rental_agreements;
  v_in_person boolean;
  v_ip text;
begin
  if v_uid is null then
    raise exception 'Please log in again.' using errcode = '28000';
  end if;
  if p_signature_data is null
     or p_signature_data not like 'data:image/png;base64,%'
     or length(p_signature_data) > 500000 then
    raise exception 'Please sign the agreement again.' using errcode = '22023';
  end if;

  select * into v_booking from public.bubatrent_booking_bookings where id = p_booking_id for update;
  if not found or v_booking.user_id is null then
    raise exception 'Booking not found.' using errcode = 'P0002';
  end if;
  -- The customer signs in their own account. Staff of the booking's fleet
  -- may instead take the customer's signature in person on their device.
  v_in_person := v_booking.user_id <> v_uid
                 and coalesce(public.bubatrent_is_admin(), false)
                 and coalesce(public.bubatrent_can_access_fleet(v_booking.fleet_group_id), false);
  if v_booking.user_id <> v_uid and not v_in_person then
    raise exception 'Booking not found.' using errcode = 'P0002';
  end if;
  if v_booking.status not in ('HOLD', 'DEPOSIT_PAID', 'CONFIRMED', 'PICKUP', 'RETURNED')
     or (v_booking.status = 'HOLD' and v_in_person) then
    raise exception 'This booking cannot be signed right now.' using errcode = '22023';
  end if;
  -- At checkout the customer signs before paying the deposit, while the hold lasts
  if v_booking.status = 'HOLD' and v_booking.hold_expires_at < now() then
    raise exception 'Your hold has expired. Please start over.' using errcode = '22023';
  end if;

  select * into v_car from public.bubatrent_booking_cars where id = v_booking.car_id;
  select * into v_profile from public.bubatrent_booking_profiles where id = v_booking.user_id;

  -- First address in X-Forwarded-For is the client. The setting is unset or
  -- '' outside an API request, and ''::json would raise.
  v_ip := nullif(trim(split_part(coalesce(
    nullif(current_setting('request.headers', true), '')::json->>'x-forwarded-for', ''), ',', 1)), '');

  begin
    insert into public.bubatrent_booking_rental_agreements (
      booking_id, customer_id, customer_name, customer_ic, customer_phone,
      car_model, car_plate, pickup_date, return_date, pickup_time, return_time, rental_rate,
      total_price, deposit_amount, signature_data, ip_address, signed_in_person_by
    ) values (
      v_booking.id,
      v_booking.user_id,
      coalesce(nullif(v_profile.display_name, ''), nullif(v_booking.customer_name, ''),
               case when v_profile.email not like '%@bubatrent.local' then v_profile.email end, ''),
      coalesce(v_profile.ic_number, ''),
      coalesce(v_profile.phone, v_booking.customer_phone, ''),
      trim(coalesce(v_car.brand, '') || ' ' || coalesce(v_car.model, '')),
      coalesce(v_car.plate_number, ''),
      v_booking.pickup_date,
      v_booking.return_date,
      v_booking.pickup_time,
      v_booking.return_time,
      -- The rate the customer pays: the rent over the days, as the agreement
      -- page shows it. With both times the days count in hours (1 day 12 hours = 1.5).
      round(coalesce(v_booking.total_price, 0)
            / greatest(public.bubatrent_booking_days(v_booking), 1), 2),
      v_booking.total_price,
      v_booking.deposit_amount,
      p_signature_data,
      v_ip,
      case when v_in_person then v_uid end
    )
    returning * into v_agreement;
  exception when unique_violation then
    raise exception 'This booking has already been signed.' using errcode = '23505';
  end;

  -- Reading and signing used part of the hold: give a fresh 10 minutes to pay
  if v_booking.status = 'HOLD' then
    update public.bubatrent_booking_bookings
       set hold_expires_at = greatest(hold_expires_at, now() + interval '10 minutes')
     where id = v_booking.id;
  end if;

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  values (
    v_uid, 'SIGN_AGREEMENT', 'booking', v_booking.id,
    jsonb_build_object('by', case when v_in_person then 'admin' else 'customer' end,
                       'in_person', v_in_person, 'customer_name', v_agreement.customer_name)
  );

  return v_agreement;
end;
$function$;

-- The booking history shows time changes with the dates
CREATE OR REPLACE FUNCTION public.bubatrent_audit_booking()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_by text := case when auth.uid() is null then 'system'
                    when public.bubatrent_is_admin() then 'admin'
                    else 'customer' end;
  v_submit boolean := old.status = 'HOLD' and new.status = 'DEPOSIT_PAID';
  v_log jsonb := '[]'::jsonb;
  v_credit numeric;
begin
  -- Expiry is routine (holds) or logged by the 48-hour release itself, and
  -- a HOLD cancelled at checkout is an abandoned cart.
  if new.status is distinct from old.status
     and new.status <> 'EXPIRED'
     and not (old.status = 'HOLD' and new.status = 'CANCELLED') then
    v_log := v_log || jsonb_build_object(
      'action', case
        when old.status = 'EXPIRED' then 'REACTIVATE_EXPIRED'
        when v_submit then 'SUBMIT_DEPOSIT'
        when new.status = 'CONFIRMED' then 'CONFIRM_BOOKING'
        when new.status = 'PICKUP' then 'MARK_PICKED_UP'
        when new.status = 'RETURNED' then 'MARK_RETURNED'
        when new.status = 'CANCELLED' then 'CANCEL_BOOKING'
        else 'CHANGE_STATUS' end,
      'details', jsonb_build_object('from', old.status, 'to', new.status)
        || case when old.status = 'EXPIRED'
             then jsonb_build_object('reason', new.reactivation_reason) else '{}'::jsonb end
        || case when v_submit
             then jsonb_build_object('amount', new.deposit_amount, 'credit_applied', new.credit_applied)
             else '{}'::jsonb end
        || case when new.status = 'RETURNED' and new.status is distinct from old.status
             then jsonb_build_object('actual_return_date', new.actual_return_date) else '{}'::jsonb end);
  end if;

  if new.deposit_status is distinct from old.deposit_status and not v_submit then
    v_log := v_log || jsonb_build_object(
      'action', case new.deposit_status
        when 'verified' then 'VERIFY_DEPOSIT'
        when 'rejected' then 'REJECT_DEPOSIT'
        when 'uploaded' then 'UPLOAD_DEPOSIT_RECEIPT'
        else 'CHANGE_DEPOSIT_STATUS' end,
      'details', jsonb_build_object(
        'from', old.deposit_status, 'to', new.deposit_status, 'amount', new.deposit_amount));
  end if;

  if new.full_payment_status is distinct from old.full_payment_status then
    v_log := v_log || jsonb_build_object(
      'action', case new.full_payment_status
        when 'verified' then 'VERIFY_FULL_PAYMENT'
        when 'uploaded' then 'UPLOAD_FULL_PAYMENT'
        else 'CHANGE_FULL_PAYMENT_STATUS' end,
      'details', jsonb_build_object(
        'from', old.full_payment_status, 'to', new.full_payment_status,
        'amount', coalesce(new.full_payment_amount, new.total_price)));
  end if;

  if new.pickup_date is distinct from old.pickup_date
     or new.return_date is distinct from old.return_date
     or new.pickup_time is distinct from old.pickup_time
     or new.return_time is distinct from old.return_time then
    v_log := v_log || jsonb_build_object(
      'action', 'CHANGE_DATES',
      'details', jsonb_build_object(
        'from', old.pickup_date || coalesce(' ' || to_char(old.pickup_time, 'HH24:MI'), '')
                || ' → ' || old.return_date || coalesce(' ' || to_char(old.return_time, 'HH24:MI'), ''),
        'to', new.pickup_date || coalesce(' ' || to_char(new.pickup_time, 'HH24:MI'), '')
              || ' → ' || new.return_date || coalesce(' ' || to_char(new.return_time, 'HH24:MI'), '')));
  end if;

  if new.total_price is distinct from old.total_price
     or new.deposit_amount is distinct from old.deposit_amount then
    v_log := v_log || jsonb_build_object(
      'action', 'CHANGE_PRICE',
      'details', jsonb_build_object(
        'total_from', old.total_price, 'total_to', new.total_price,
        'deposit_from', old.deposit_amount, 'deposit_to', new.deposit_amount));
  end if;

  if new.deposit_on_hold is distinct from old.deposit_on_hold then
    v_log := v_log || jsonb_build_object(
      'action', case when new.deposit_on_hold then 'HOLD_DEPOSIT' else 'RELEASE_DEPOSIT' end,
      'details', jsonb_build_object('amount', new.deposit_amount));
  end if;

  if new.deposit_credited_at is not null and old.deposit_credited_at is null then
    -- The ledger row bubatrent_track_booking wrote in this transaction
    select coalesce(sum(t.amount), 0) into v_credit
      from public.bubatrent_booking_credit_transactions t
     where t.booking_id = new.id and t.type = 'deposit_return' and t.created_at = now();
    v_log := v_log || jsonb_build_object(
      'action', 'DEPOSIT_TO_CREDIT', 'details', jsonb_build_object('amount', v_credit));
  end if;

  if new.status = 'CANCELLED' and old.status is distinct from 'CANCELLED'
     and coalesce(old.credit_applied, 0) > 0 and coalesce(new.credit_applied, 0) = 0 then
    v_log := v_log || jsonb_build_object(
      'action', 'RETURN_APPLIED_CREDIT', 'details', jsonb_build_object('amount', old.credit_applied));
  end if;

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  select auth.uid(), e->>'action', 'booking', new.id, (e->'details') || jsonb_build_object('by', v_by)
    from jsonb_array_elements(v_log) e;

  return null;
end;
$function$;


revoke all on function public.bubatrent_create_hold_booking(uuid, date, date, time) from public, anon;
grant execute on function public.bubatrent_create_hold_booking(uuid, date, date, time) to authenticated;

commit;
