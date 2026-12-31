// Official receipts (owner, 31 Dec 2026): the invoice says what is owed and
// how to pay; a receipt is proof of one payment received (deposit, rent or
// charges), with its own number, or of a refund paid back to the customer.
// Payments come from bubatrent_booking_payments; refunds are 'payout'
// credit transactions linked to the booking.
import { customerRentalChanges, depositDue, rentDue } from './rent';
import { workshopPayments } from './workshop';

const byDate = (a, b) => String(a.created_at).localeCompare(String(b.created_at));
const sum = (rows, key = 'amount') => rows.reduce((s, r) => s + Number(r[key] || 0), 0);
const round2 = (n) => Math.round(n * 100) / 100;

/** A payment's receipt number: RCP- and the start of its id, like INV- for the booking. */
export function receiptNumber(paymentId) {
  return `RCP-${String(paymentId).slice(0, 8).toUpperCase()}`;
}

/** A refund's number. */
export function refundNumber(transactionId) {
  return `RFD-${String(transactionId).slice(0, 8).toUpperCase()}`;
}

/**
 * Payments that get a receipt, oldest first: money the customer paid and we
 * received. A partner's settlement (counted against her share, not paid by
 * the customer) and test payments get none.
 */
export function receiptPayments(booking) {
  return (booking?.bubatrent_booking_payments || [])
    .filter(
      (p) =>
        p.status === 'completed' &&
        !p.simulated &&
        p.payment_method !== 'settlement' &&
        Number(p.amount) > 0
    )
    .sort(byDate);
}

/** Refunds paid out for this booking, oldest first, from its credit transactions. */
export function bookingRefunds(booking, creditTransactions = []) {
  return creditTransactions
    .filter((t) => t.type === 'payout' && t.booking_id === booking?.id)
    .sort(byDate);
}

/**
 * Every receipt for a booking, oldest first:
 * [{ id, kind: 'payment' | 'refund', number, purpose, amount, date }].
 * purpose is the payment type (deposit, full_payment, charge) or 'refund'.
 */
export function bookingReceipts(booking, creditTransactions = []) {
  const paid = receiptPayments(booking).map((p) => ({
    id: p.id,
    kind: 'payment',
    number: receiptNumber(p.id),
    purpose: p.payment_type,
    amount: Number(p.amount),
    date: p.created_at,
  }));
  const refunded = bookingRefunds(booking, creditTransactions).map((t) => ({
    id: t.id,
    kind: 'refund',
    number: refundNumber(t.id),
    purpose: 'refund',
    amount: Math.abs(Number(t.amount)),
    date: t.created_at,
  }));
  return [...paid, ...refunded].sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

/** What a receipt is for, in Malay and English. */
export const RECEIPT_PURPOSES = {
  deposit: { ms: 'Deposit keselamatan', en: 'Security deposit' },
  full_payment: { ms: 'Sewa kenderaan', en: 'Vehicle rental' },
  charge: { ms: 'Caj selepas sewaan', en: 'Charges after the rental' },
  refund: { ms: 'Bayaran balik', en: 'Refund' },
};

/** How it was paid, in Malay and English. */
export function paymentMethodLabel(method) {
  if (method === 'cash') return { ms: 'Tunai', en: 'Cash' };
  if (method === 'bank_transfer' || !method) return { ms: 'Pindahan bank', en: 'Bank transfer' };
  const words = String(method).replaceAll('_', ' ');
  return { ms: words, en: words };
}

/**
 * What was still owed right after this payment. Worked back from what is
 * owed now: add the payments made since, and take off the changes made
 * since (an extension added later wasn't owed yet). Agreed prices count as
 * the price from the start, so a receipt never shows an earlier price
 * (customers see the agreed rate only). A charge payment counts against the
 * charges only; rent and deposit payments against the rent and deposit.
 */
export function balanceAfter(booking, payment) {
  const at = String(payment.created_at);
  const later = (row) => String(row.created_at) > at;
  const completed = (booking.bubatrent_booking_payments || []).filter(
    (p) => p.status === 'completed' && p.id !== payment.id
  );
  if (payment.payment_type === 'charge') {
    const chargesPaidSince = sum(completed.filter((p) => p.payment_type === 'charge' && later(p)));
    return round2(Math.max(Number(booking.amount_owed || 0) + chargesPaidSince, 0));
  }
  const cancelled = ['CANCELLED', 'EXPIRED'].includes(booking.status);
  const owedNow = (cancelled ? 0 : rentDue(booking)) + depositDue(booking);
  const paidSince = sum(completed.filter((p) => p.payment_type !== 'charge' && later(p)));
  const workshopSince = sum(workshopPayments(booking).filter(later), 'to_rent');
  const changedSince = sum(customerRentalChanges(booking).filter(later));
  return round2(Math.max(owedNow + paidSince + workshopSince - changedSince, 0));
}
