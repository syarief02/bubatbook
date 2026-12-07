-- Admins can mark a booking Picked Up before the customer has signed the
-- rental agreement, when the car has already been handed over (owner,
-- 7 Dec 2026: "Let admin mark picked up"). The admin gives a reason, which
-- goes into the booking history. The customer can still sign afterwards,
-- online or at the counter. The full rental payment rule is unchanged.
--
-- Only bubatrent_admin_pickup_before_signing() can skip the agreement check:
-- it sets a transaction-local flag that bubatrent_track_booking() reads.
-- A plain status update from the website still needs a signed agreement.

begin;

create or replace function public.bubatrent_track_booking()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  -- This function runs as its owner, so current_user can't tell a website
  -- request apart; the role setting still holds the request's role.
  v_from_site boolean := coalesce(current_setting('role', true), '') in ('anon', 'authenticated');
  -- Set only by bubatrent_admin_pickup_before_signing(), for its own update
  v_unsigned_pickup boolean := coalesce(current_setting('bubatrent.pickup_before_signing', true), '') = 'on';
begin
  new.updated_at := now();

  if v_from_site and new.status is distinct from old.status then
    if new.status = 'CONFIRMED' and coalesce(new.deposit_status, '') <> 'verified' then
      raise exception 'Verify the deposit before confirming this booking.' using errcode = '22023';
    end if;
    if new.status = 'PICKUP' then
      if not v_unsigned_pickup and not exists (
        select 1 from public.bubatrent_booking_rental_agreements a where a.booking_id = new.id
      ) then
        raise exception 'Cannot mark as picked up: the rental agreement has not been signed yet.'
          using errcode = '22023';
      end if;
      if coalesce(new.full_payment_status, '') <> 'verified' then
        raise exception 'Cannot mark as picked up: verify the full rental payment first.'
          using errcode = '22023';
      end if;
    end if;
    if new.status = 'RETURNED' and old.status <> 'PICKUP' then
      raise exception 'Only a booking that was picked up can be marked returned.'
        using errcode = '22023';
    end if;
  end if;

  -- The deposit goes back to the customer as credit once the booking is
  -- over: returned (unless held for damage checks), released from hold, or
  -- cancelled after the deposit was verified.
  if new.user_id is not null
     and new.deposit_credited_at is null
     and new.status in ('RETURNED', 'CANCELLED')
     and new.deposit_status = 'verified'
     and not (new.status = 'RETURNED' and new.deposit_on_hold)
     and (new.status is distinct from old.status
          or old.deposit_status is distinct from 'verified'
          or (old.deposit_on_hold and not new.deposit_on_hold)) then
    perform public.bubatrent_give_back_booking_credit(
      new,
      case when new.status = 'RETURNED' then 'Deposit returned after the rental'
           else 'Deposit returned: booking cancelled' end);
    new.deposit_credited_at := now();

  -- Cancelled before the deposit was verified: give back the credit the
  -- customer applied to it.
  elsif new.status = 'CANCELLED' and old.status is distinct from 'CANCELLED'
        and new.user_id is not null
        and new.deposit_credited_at is null
        and coalesce(new.deposit_status, '') <> 'verified'
        and coalesce(new.credit_applied, 0) > 0 then
    perform public.bubatrent_give_back_booking_credit(new, 'Booking cancelled: credit returned');
    new.credit_applied := 0;
  end if;

  return new;
end;
$$;

-- The car is already with the customer but the agreement isn't signed yet
create or replace function public.bubatrent_admin_pickup_before_signing(
  p_booking_id uuid,
  p_reason text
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
  update public.bubatrent_booking_bookings set status = 'PICKUP' where id = p_booking_id;
  perform set_config('bubatrent.pickup_before_signing', '', true);

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  values (auth.uid(), 'PICKUP_BEFORE_SIGNING', 'booking', p_booking_id,
    jsonb_build_object('reason', v_reason, 'by', 'admin'));
end;
$$;

revoke all on function public.bubatrent_admin_pickup_before_signing(uuid, text) from public, anon;
grant execute on function public.bubatrent_admin_pickup_before_signing(uuid, text) to authenticated;

commit;
