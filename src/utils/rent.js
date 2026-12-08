// A booking's rent as it stands (after an agreed price, an extension or an
// early return) and what was paid towards it; the changes made to the
// rental (bubatrent_booking_rental_changes).
import { formatDate } from './dates';
import { formatMYR } from './pricing';

/** Statuses in which a rental can be changed (price, dates, car). */
export const RENTAL_CHANGE_STATUSES = ['DEPOSIT_PAID', 'CONFIRMED', 'PICKUP', 'RETURNED'];

/** The rental price now. */
export function rentalAmount(booking) {
  return Number(booking.total_price || 0);
}

/** Rent still to pay: the price less payments and workshop payments. */
export function rentDue(booking) {
  return Math.max(rentalAmount(booking) - Number(booking.rent_paid || 0), 0);
}

/**
 * Deposit still to pay: the deposit less its completed payments (a deposit
 * payment includes any credit applied). A verified deposit with no payment
 * recorded (older records) counts as paid in full; one not paid yet needs
 * only the part not covered by credit. Nothing is due once the booking is
 * returned, cancelled or expired. Needs bubatrent_booking_payments.
 */
export function depositDue(booking) {
  if (['RETURNED', 'CANCELLED', 'EXPIRED'].includes(booking.status)) return 0;
  const amount = Number(booking.deposit_amount || 0);
  const payments = (booking.bubatrent_booking_payments || []).filter(
    (p) => p.payment_type === 'deposit' && p.status === 'completed'
  );
  if (!payments.length) {
    if (booking.deposit_status === 'verified') return 0;
    return Math.max(amount - Number(booking.credit_applied || 0), 0);
  }
  const paid = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  return Math.max(amount - paid, 0);
}

/**
 * Every receipt for the rent, oldest first: one per rent payment that came
 * with a receipt (the first payment, then each extension's), then a receipt
 * sent but not checked yet. The booking itself keeps only the latest receipt
 * (full_payment_receipt_path); each payment keeps its own.
 * [{path, amount, date, waiting}] (amount and date null for one not yet paid).
 */
export function rentReceipts(booking) {
  const receipts = (booking?.bubatrent_booking_payments || [])
    .filter((p) => p.payment_type === 'full_payment' && p.status === 'completed' && p.receipt_path)
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
    .map((p) => ({
      path: p.receipt_path,
      amount: Number(p.amount),
      date: p.created_at,
      waiting: false,
    }));
  const latest = booking?.full_payment_receipt_path;
  if (latest && !receipts.some((r) => r.path === latest)) {
    receipts.push({
      path: latest,
      amount: null,
      date: null,
      waiting: booking.full_payment_status === 'uploaded',
    });
  }
  return receipts;
}

/** The select for the customer's payments and receipts on a booking. */
export const CUSTOMER_RECEIPTS_SELECT =
  'deposit_receipt_path, full_payment_receipt_path, bubatrent_booking_payments(amount, payment_type, status, receipt_path, created_at)';

const RECEIPT_LABELS = { deposit: 'Deposit', full_payment: 'Payment', charge: 'Charge' };

/**
 * Every receipt the customer sent for a booking (deposit, rent, charges),
 * oldest first: one per payment that has a receipt, then the deposit and rent
 * receipts on the booking itself if no payment carries them yet.
 * [{path, label}] e.g. "Payment RM1,220".
 */
export function customerReceipts(booking) {
  const list = (booking?.bubatrent_booking_payments || [])
    .filter((p) => p.receipt_path && p.status !== 'failed')
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
    .map((p) => ({
      path: p.receipt_path,
      label: `${RECEIPT_LABELS[p.payment_type] || 'Payment'} ${formatMYR(p.amount)}`,
    }));
  for (const [path, label] of [
    [booking?.deposit_receipt_path, 'Deposit receipt'],
    [booking?.full_payment_receipt_path, 'Payment receipt'],
  ]) {
    if (path && !list.some((r) => r.path === path)) list.push({ path, label });
  }
  return list;
}

export function rentalChanges(booking) {
  return [...(booking?.bubatrent_booking_rental_changes || [])].sort((a, b) =>
    String(a.created_at).localeCompare(String(b.created_at))
  );
}

/**
 * The changes a customer sees (invoice, My Bookings, agreement): everything
 * but agreed prices. A customer only ever sees the agreed rent, never the
 * earlier price or the reason it changed (owner, 9 Dec 2026). Admin pages
 * keep the full history.
 */
export function customerRentalChanges(booking) {
  return rentalChanges(booking).filter((c) => c.kind !== 'price');
}

function daysBetween(from, to) {
  return Math.round((Date.parse(to) - Date.parse(from)) / 86400000);
}

function carName(car) {
  if (!car) return 'another car';
  return car.plate_number ? `${car.name} (${car.plate_number})` : car.name;
}

/**
 * One change in words, e.g. "Extended to 12 Jun 2027 (+3 days)". `you`
 * words it for the customer.
 */
export function changeText(change, { you = false } = {}) {
  switch (change.kind) {
    case 'price':
      return `Agreed price${change.note ? `: ${change.note}` : ''}`;
    case 'extension': {
      const days = daysBetween(change.old_return, change.new_return);
      return `Extended to ${formatDate(change.new_return)} (+${days} day${days === 1 ? '' : 's'})`;
    }
    case 'early_return': {
      const days = daysBetween(change.new_return, change.old_return);
      const why =
        change.reason === 'breakdown'
          ? 'car broke down, no replacement'
          : Number(change.penalty) > 0
            ? `${formatMYR(change.penalty)} kept as the early-return penalty`
            : `ended early by ${you ? 'you' : 'the customer'}`;
      return `Ended early on ${formatDate(change.new_return)}: ${days} day${days === 1 ? '' : 's'} unused (${why})`;
    }
    case 'car_change':
      return `Car replaced from ${formatDate(change.change_date)}: ${carName(change.to_car)} instead of ${carName(change.from_car)}`;
    default:
      return change.kind;
  }
}

/** The select for a booking's changes, with the cars' names. */
export const RENTAL_CHANGES_SELECT =
  'bubatrent_booking_rental_changes(*, from_car:bubatrent_booking_cars!from_car_id(name, plate_number), to_car:bubatrent_booking_cars!to_car_id(name, plate_number))';
