import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { RENTAL_CHANGES_SELECT } from '../utils/rent';

export function useBookings(userId) {
  const {
    data: bookings = [],
    isLoading: loading,
    error: queryError,
    refetch,
  } = useQuery({
    queryKey: ['bookings', userId],
    queryFn: async () => {
      const { data, error: fetchError } = await supabase
        .from('bubatrent_booking_bookings')
        .select(
          '*, bubatrent_booking_cars(name, brand, model, image_url), bubatrent_booking_charges(id, kind, amount, from_deposit, description, created_at), ' +
            'bubatrent_booking_workshop_payments(id, workshop, description, paid_on, amount, to_rent, to_charges, to_credit, created_at), ' +
            // Each rent payment's receipt (the first payment and each extension's),
            // and each payment's official receipt
            'bubatrent_booking_payments(id, amount, payment_type, payment_method, status, simulated, receipt_path, created_at), ' +
            RENTAL_CHANGES_SELECT
        )
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      // Refunds paid back to the customer, for their refund receipts. Without
      // them the bookings still show, just without refund receipts.
      const { data: refunds, error: refundError } = await supabase
        .from('bubatrent_booking_credit_transactions')
        .select('id, booking_id, amount, type, created_at')
        .eq('user_id', userId)
        .eq('type', 'payout');
      if (refundError) console.error(refundError);
      return (data || []).map((b) => ({
        ...b,
        refunds: (refunds || []).filter((t) => t.booking_id === b.id),
      }));
    },
    enabled: !!userId,
    staleTime: 60 * 1000, // 1 min cache
  });

  return { bookings, loading, error: queryError?.message || null, refetch };
}

/**
 * Mark abandoned checkouts (HOLD past hold_expires_at) as EXPIRED for all users,
 * so they stop blocking the dates. Call before admin-created bookings or date edits.
 */
/**
 * The signed-in customer's deposit credit by fleet: [{fleet_group_id, fleet_name, balance}].
 * Credit is owed by the fleet that gave it and only pays deposits with that fleet.
 */
export function useMyFleetCredits(userId) {
  const { data: credits = [], refetch } = useQuery({
    queryKey: ['my-fleet-credits', userId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('bubatrent_my_fleet_credits');
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId,
  });
  return { credits, refetch };
}

export async function expireStaleHolds() {
  const { error } = await supabase.rpc('bubatrent_expire_stale_holds');
  if (error) throw error;
}

/**
 * Hold a car for 24 hours (or until the pick-up day ends) while the customer
 * checks out. Coming back for the same car and dates returns the same hold.
 * The server computes price and deposit from the car's daily rate and rejects
 * overlapping dates, so two customers can never hold the same car and day.
 */
export async function createHoldBooking(carId, pickupDate, returnDate, pickupTime = null) {
  // The car is due back at the pick-up time on the return day (24-hour days)
  const { data, error } = await supabase.rpc('bubatrent_create_hold_booking', {
    p_car_id: carId,
    p_pickup: pickupDate,
    p_return: returnDate,
    p_pickup_time: pickupTime || null,
  });

  if (error) throw error;
  return data;
}

/**
 * Atomically mark the deposit paid, record the payment and apply any credit.
 * receiptPath may be null only when credit covers the whole deposit.
 */
export async function submitBookingDeposit(bookingId, receiptPath) {
  const { data, error } = await supabase.rpc('bubatrent_submit_booking_deposit', {
    p_booking_id: bookingId,
    p_receipt_path: receiptPath,
  });

  if (error) throw error;
  return data;
}

export async function updateBookingCustomerInfo(bookingId, customerInfo) {
  const { data, error } = await supabase
    .from('bubatrent_booking_bookings')
    .update({
      customer_name: customerInfo.name,
      customer_email: customerInfo.email,
      customer_phone: customerInfo.phone,
      notes: customerInfo.notes || '',
    })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getBooking(bookingId) {
  const { data, error } = await supabase
    .from('bubatrent_booking_bookings')
    .select(
      '*, bubatrent_booking_cars(*), bubatrent_booking_payments(*), bubatrent_booking_charges(*)'
    )
    .eq('id', bookingId)
    .single();

  if (error) throw error;
  return data;
}

export async function cancelBooking(bookingId, userId) {
  let query = supabase
    .from('bubatrent_booking_bookings')
    .update({ status: 'CANCELLED' })
    .eq('id', bookingId);

  // If userId provided, enforce ownership (customer path)
  if (userId) query = query.eq('user_id', userId);

  const { data, error } = await query.select().single();

  if (error) throw error;
  return data;
}
