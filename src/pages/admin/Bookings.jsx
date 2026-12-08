import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { useAdminBookings, updateBookingStatus } from '../../hooks/useAdmin';
import { useFleet } from '../../hooks/useFleet';
import { useToast } from '../../components/Toast';
import BookingStatusBadge from '../../components/BookingStatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { formatDate, formatDateAndTime } from '../../utils/dates';
import { formatMYR } from '../../utils/pricing';
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Filter,
  Hash,
  Search,
  Timer,
} from 'lucide-react';

// Two sections: bookings still running or coming up, and finished ones.
// A booking moves to Completed by itself as soon as it is marked Returned
// (or is cancelled or expires).
const VIEWS = {
  active: {
    label: 'In progress',
    icon: Timer,
    statuses: ['HOLD', 'DEPOSIT_PAID', 'CONFIRMED', 'PICKUP'],
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    statuses: ['RETURNED', 'CANCELLED', 'EXPIRED'],
  },
};

const STATUS_LABELS = {
  HOLD: 'Hold',
  DEPOSIT_PAID: 'Deposit Paid',
  CONFIRMED: 'Confirmed',
  PICKUP: 'Picked Up',
  RETURNED: 'Returned',
  CANCELLED: 'Cancelled',
  EXPIRED: 'Expired',
};

const PAGE = 50;

const time = (d) => (d ? new Date(d).getTime() : 0);
const finishedAt = (b) => b.actual_return_date || b.return_date;

// "December 2026", in Malaysia time (dates are stored as midnight MYT)
const monthOf = (d) =>
  d
    ? new Date(d).toLocaleDateString('en-MY', {
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Kuala_Lumpur',
      })
    : 'No date';

function viewFromParams(params) {
  if (params.get('view') === 'completed') return 'completed';
  if (params.get('deposit') === 'held') return 'completed';
  if (VIEWS.completed.statuses.includes(params.get('status'))) return 'completed';
  return 'active';
}

export default function AdminBookings() {
  const toast = useToast();
  const { activeFleetId } = useFleet();
  const [searchParams, setSearchParams] = useSearchParams();
  const view = viewFromParams(searchParams);
  const statusParam = searchParams.get('status');
  const statusFilter = VIEWS[view].statuses.includes(statusParam) ? statusParam : 'ALL';
  // ?deposit=held (from the dashboard): returned cars whose deposit waits to be settled
  const heldOnly = view === 'completed' && searchParams.get('deposit') === 'held';
  const [customerSearch, setCustomerSearch] = useState('');
  const [shown, setShown] = useState(PAGE);
  const { bookings, loading, error, refetch } = useAdminBookings({ fleetId: activeFleetId });

  // Kept in the address, so Back from a booking returns to the same section and filter
  function setFilters(next) {
    const params = new URLSearchParams();
    const v = next.view ?? view;
    if (v === 'completed') params.set('view', 'completed');
    const s = 'status' in next ? next.status : statusFilter;
    if (s && s !== 'ALL') params.set('status', s);
    const held = 'held' in next ? next.held : heldOnly;
    if (v === 'completed' && held) params.set('deposit', 'held');
    setSearchParams(params, { replace: true });
    setShown(PAGE);
  }

  // Search looks through both sections; the section tabs show how many match in each
  const q = customerSearch.trim().toLowerCase();
  const digits = q.replace(/\D/g, '');
  const matching = q
    ? bookings.filter(
        (b) =>
          (b.customer_name || '').toLowerCase().includes(q) ||
          (b.customer_email || '').toLowerCase().includes(q) ||
          (digits.length >= 3 && (b.customer_phone || '').replace(/\D/g, '').includes(digits)) ||
          b.id.toLowerCase().startsWith(q)
      )
    : bookings;
  const inView = (v) => matching.filter((b) => VIEWS[v].statuses.includes(b.status));
  const counts = { active: inView('active').length, completed: inView('completed').length };

  const list = inView(view).filter((b) => {
    if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
    if (heldOnly && !(b.status === 'RETURNED' && b.deposit_on_hold)) return false;
    return true;
  });

  // In progress: cars out now (due back soonest first), then coming up (pick-up soonest first).
  // Completed: newest first, in months.
  let groups;
  if (view === 'active') {
    const out = list
      .filter((b) => b.status === 'PICKUP')
      .sort((a, b) => time(a.return_date) - time(b.return_date));
    const next = list
      .filter((b) => b.status !== 'PICKUP')
      .sort((a, b) => time(a.pickup_date) - time(b.pickup_date));
    groups = [
      { title: 'With the customer now', items: out },
      { title: 'Coming up', items: next },
    ].filter((g) => g.items.length);
  } else {
    const sorted = [...list].sort((a, b) => time(finishedAt(b)) - time(finishedAt(a)));
    groups = [];
    for (const b of sorted.slice(0, shown)) {
      const title = monthOf(finishedAt(b));
      if (groups[groups.length - 1]?.title !== title) groups.push({ title, items: [] });
      groups[groups.length - 1].items.push(b);
    }
  }
  const hiddenCount = view === 'completed' ? Math.max(0, list.length - shown) : 0;

  const other = view === 'active' ? 'completed' : 'active';
  let emptyText;
  if (q) {
    emptyText = counts[other]
      ? `No match here. ${VIEWS[other].label} has ${counts[other]}.`
      : 'Try a different search term';
  } else if (heldOnly) emptyText = 'No deposits on hold.';
  else if (statusFilter !== 'ALL')
    emptyText = `No ${STATUS_LABELS[statusFilter].toLowerCase()} bookings.`;
  else if (view === 'active')
    emptyText = 'No bookings in progress. Returned rentals are under Completed.';
  else emptyText = 'No completed bookings yet.';

  async function handleStatusChange(bookingId, newStatus) {
    try {
      await updateBookingStatus(bookingId, newStatus);
      toast.success(`Booking ${newStatus.toLowerCase()} successfully`);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  }

  const chip = (active, tone = 'violet') =>
    `px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
      active
        ? tone === 'amber'
          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          : 'bg-violet-500/20 text-violet-300 border border-violet-500/30'
        : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
    }`;

  return (
    <AdminLayout title="Bookings">
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search customer name, phone, email, or booking ID..."
          value={customerSearch}
          onChange={(e) => {
            setCustomerSearch(e.target.value);
            setShown(PAGE);
          }}
          className="input-field !pl-10 !py-2 text-sm"
        />
      </div>

      {/* Sections */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {Object.entries(VIEWS).map(([key, v]) => {
          const Icon = v.icon;
          const active = view === key;
          return (
            <button
              key={key}
              onClick={() => setFilters({ view: key, status: 'ALL', held: false })}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                active
                  ? 'bg-violet-500/20 text-white border border-violet-500/40'
                  : 'bg-white/5 text-slate-400 border border-white/5 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-violet-300' : ''}`} />
              {v.label}
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  active ? 'bg-violet-500/30 text-violet-200' : 'bg-white/10 text-slate-400'
                }`}
              >
                {counts[key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Status filter inside the section */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter className="w-4 h-4 text-slate-500 shrink-0" />
        {['ALL', ...VIEWS[view].statuses].map((s) => (
          <button
            key={s}
            onClick={() => setFilters({ status: s })}
            className={chip(statusFilter === s)}
          >
            {s === 'ALL' ? 'All' : STATUS_LABELS[s]}
          </button>
        ))}
        {view === 'completed' && (
          <button
            onClick={() => setFilters({ held: !heldOnly })}
            className={chip(heldOnly, 'amber')}
          >
            Deposit on hold
          </button>
        )}
        <span className="text-xs text-slate-600 ml-auto whitespace-nowrap">
          {list.length} result{list.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="glass-card text-center">
          <p className="text-red-400">{error}</p>
        </div>
      ) : list.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No bookings found" description={emptyText} />
      ) : (
        <div className="space-y-6">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                {g.title}
                <span className="text-slate-600 font-normal normal-case">({g.items.length})</span>
              </h2>
              <div className="space-y-3">
                {g.items.map((booking) => (
                  <BookingRow
                    key={booking.id}
                    booking={booking}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            </section>
          ))}
          {hiddenCount > 0 && (
            <button
              onClick={() => setShown((n) => n + PAGE)}
              className="w-full py-3 rounded-xl text-sm font-medium bg-white/5 text-slate-300 hover:bg-white/10 transition-colors"
            >
              Show {Math.min(PAGE, hiddenCount)} more ({hiddenCount} older)
            </button>
          )}
        </div>
      )}
    </AdminLayout>
  );
}

function BookingRow({ booking, onStatusChange }) {
  const car = booking.bubatrent_booking_cars;
  const returnedLate =
    booking.status === 'RETURNED' &&
    booking.actual_return_date &&
    formatDate(booking.actual_return_date) !== formatDate(booking.return_date);
  return (
    <div className="glass-card">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Car info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {car?.image_url && (
            <img
              src={car.image_url}
              alt={car.name}
              className="w-16 h-12 rounded-lg object-cover shrink-0"
            />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-white font-medium text-sm truncate">{car?.name || 'Car'}</h3>
              <BookingStatusBadge status={booking.status} />
              {booking.status === 'RETURNED' && booking.deposit_on_hold && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 whitespace-nowrap">
                  Deposit on hold
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <p className="text-xs text-slate-500 truncate">
                {booking.customer_name || 'No name'} · {booking.customer_email || 'No email'}
              </p>
              <span className="text-[10px] text-slate-600 font-mono flex items-center gap-0.5 shrink-0">
                <Hash className="w-2.5 h-2.5" />
                {booking.id.slice(0, 8)}
              </span>
            </div>
          </div>
        </div>

        {/* Date & Price */}
        <div className="flex gap-6 text-xs shrink-0">
          <div>
            <p className="text-slate-500">Dates</p>
            <p className="text-slate-200">
              {formatDateAndTime(booking.pickup_date, booking.pickup_time)} →{' '}
              {formatDateAndTime(booking.return_date, booking.return_time)}
            </p>
            {returnedLate && (
              <p className="text-slate-500">Returned {formatDate(booking.actual_return_date)}</p>
            )}
          </div>
          <div>
            <p className="text-slate-500">Total / Deposit</p>
            <p className="text-slate-200">
              {formatMYR(booking.total_price)} /{' '}
              <span className="text-green-400">{formatMYR(booking.deposit_amount)}</span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Confirm only once the deposit is verified; until then
              the receipt has to be checked on the booking page */}
          {booking.status === 'DEPOSIT_PAID' &&
            (booking.deposit_status === 'verified' ? (
              <button
                onClick={() => onStatusChange(booking.id, 'CONFIRMED')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
              >
                Confirm
              </button>
            ) : (
              <Link
                to={`/admin/bookings/${booking.id}`}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20 transition-colors"
              >
                Check deposit
              </Link>
            ))}
          {(booking.status === 'HOLD' || booking.status === 'DEPOSIT_PAID') && (
            <button
              onClick={() => onStatusChange(booking.id, 'CANCELLED')}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
            >
              Cancel
            </button>
          )}
          <Link
            to={`/admin/bookings/${booking.id}`}
            className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
