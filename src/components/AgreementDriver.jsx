import { formatDateTime } from '../utils/dates';

// The authorised driver, when someone other than the renter drives (staff set
// it on the booking page). Shown on the agreement before and after signing; a
// driver added after the agreement was signed says so, with the date.
export default function AgreementDriver({ booking, agreedAt = null }) {
  if (!booking?.driver_name) return null;
  const addedAfter =
    agreedAt && booking.driver_set_at && new Date(booking.driver_set_at) > new Date(agreedAt);
  return (
    <div className="glass-card mb-6">
      <h2 className="text-lg font-semibold text-white mb-1">
        PEMANDU YANG DIBENARKAN (Authorised Driver)
      </h2>
      <p className="text-xs text-slate-500 mb-4">
        Kenderaan ini akan dipandu oleh pemandu di bawah. / This vehicle will be driven by the
        driver below.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-slate-500 text-xs mb-0.5">Nama / Name</p>
          <p className="text-white font-medium">{booking.driver_name}</p>
        </div>
        <div>
          <p className="text-slate-500 text-xs mb-0.5">No. K/P / IC Number</p>
          <p className="text-white font-medium">{booking.driver_ic || '—'}</p>
        </div>
        {booking.driver_licence && (
          <div className="sm:col-span-2">
            <p className="text-slate-500 text-xs mb-0.5">Lesen / Licence</p>
            <p className="text-white font-medium">{booking.driver_licence}</p>
          </div>
        )}
      </div>
      {addedAfter && (
        <p className="text-xs text-slate-500 mt-3">
          Ditambah selepas perjanjian ditandatangani, pada {formatDateTime(booking.driver_set_at)}.
          / Added after the agreement was signed, on {formatDateTime(booking.driver_set_at)}.
        </p>
      )}
    </div>
  );
}
