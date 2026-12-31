-- =====================================================================
-- Official receipts: refunds paid out to customers (2026-12-31)
--
-- Owner, 31 Dec 2026, on invoice vs receipt: an invoice says what is owed;
-- a receipt is proof of money received (one per payment) or paid back.
-- Receipts for payments are built from bubatrent_booking_payments. A refund
-- needs a row of its own to build its receipt from:
--
-- - A refund paid out to a customer from their credit (a returned deposit,
--   or rent given back to credit) is a 'payout' credit transaction linked
--   to its booking, with how it was paid (bank_transfer or cash). Its
--   amount is negative: it takes the money off the customer's credit, as a
--   deduction did.
-- - bubatrent_admin_record_refund(booking, amount, method, reference):
--   staff record a refund from the booking page. It cannot pay out more
--   than the customer's credit with the booking's fleet.
-- - The deposit refunds recorded so far as deductions ("Deposit refunded
--   by transfer: ...", all linked to their bookings) become payouts paid by
--   bank transfer. Balances don't change: they add up the amounts only.
-- =====================================================================

begin;

alter table public.bubatrent_booking_credit_transactions
  add column if not exists payment_method text;

alter table public.bubatrent_booking_credit_transactions
  drop constraint if exists bubatrent_booking_credit_transactions_payment_method_check;
alter table public.bubatrent_booking_credit_transactions
  add constraint bubatrent_booking_credit_transactions_payment_method_check
  check (payment_method is null or payment_method in ('bank_transfer', 'cash'));

update public.bubatrent_booking_credit_transactions
   set type = 'payout',
       payment_method = 'bank_transfer'
 where type = 'deducted'
   and booking_id is not null
   and description ilike 'Deposit refunded by transfer%';

create or replace function public.bubatrent_admin_record_refund(
  p_booking_id uuid,
  p_amount numeric,
  p_method text default 'bank_transfer',
  p_reference text default null
)
returns public.bubatrent_booking_credit_transactions
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_booking public.bubatrent_booking_bookings := public.bubatrent_admin_lock_booking(p_booking_id);
  v_amount numeric := round(p_amount, 2);
  v_method text := coalesce(nullif(trim(coalesce(p_method, '')), ''), 'bank_transfer');
  v_reference text := nullif(trim(coalesce(p_reference, '')), '');
  v_credit numeric;
  v_fleet_credit numeric;
  v_row public.bubatrent_booking_credit_transactions;
begin
  if v_booking.user_id is null then
    raise exception 'This rental has no customer account, so there is no credit to refund from. Use Counter (Deposit refunded).'
      using errcode = '22023';
  end if;
  if v_booking.fleet_group_id is null then
    raise exception 'This booking has no fleet, so there is no credit to refund from.' using errcode = '22023';
  end if;
  if v_amount is null or v_amount <= 0 then
    raise exception 'Enter the amount refunded.' using errcode = '22023';
  end if;
  if v_method not in ('bank_transfer', 'cash') then
    raise exception 'Choose bank transfer or cash.' using errcode = '22023';
  end if;

  select coalesce(deposit_credit, 0) into v_credit
    from public.bubatrent_booking_profiles
   where id = v_booking.user_id
   for update;
  if not found then
    raise exception 'Customer not found.' using errcode = 'P0002';
  end if;
  -- Only what the customer has with this fleet can be paid out
  v_fleet_credit := public.bubatrent_fleet_credit(v_booking.user_id, v_booking.fleet_group_id);
  if v_amount > v_fleet_credit then
    raise exception 'The customer has only RM% credit with this fleet to refund.',
      to_char(greatest(v_fleet_credit, 0), 'FM999999990.00') using errcode = '22023';
  end if;

  update public.bubatrent_booking_profiles
     set deposit_credit = v_credit - v_amount
   where id = v_booking.user_id;

  insert into public.bubatrent_booking_credit_transactions (
    user_id, booking_id, amount, type, description, admin_id, fleet_group_id, payment_method
  ) values (
    v_booking.user_id,
    v_booking.id,
    -v_amount,
    'payout',
    case when v_method = 'cash' then 'Refunded in cash' else 'Refunded by bank transfer' end
      || coalesce(': ' || v_reference, ''),
    auth.uid(),
    v_booking.fleet_group_id,
    v_method
  )
  returning * into v_row;

  insert into public.bubatrent_booking_audit_logs (admin_id, action, resource_type, resource_id, details)
  values (auth.uid(), 'RECORD_REFUND', 'booking', v_booking.id,
    jsonb_build_object('amount', v_amount, 'method', v_method, 'reference', v_reference,
                       'credit_transaction', v_row.id));

  return v_row;
end;
$$;

revoke all on function public.bubatrent_admin_record_refund(uuid, numeric, text, text) from public, anon;
grant execute on function public.bubatrent_admin_record_refund(uuid, numeric, text, text) to authenticated;

commit;
