import { useState } from 'react';
import { Loader2, UserCheck } from 'lucide-react';
import { useToast } from './Toast';
import { supabase } from '../lib/supabase';
import { friendlyDbError } from '../utils/dbErrors';
import { formatDateTime } from '../utils/dates';

// The authorised driver, when someone other than the renter drives (e.g. the
// renter's son signs, his father drives). It shows on the rental agreement;
// one set after signing shows there as added later. Empty = the renter drives.
// (bubatrent_admin_set_booking_driver)
export function BookingDriverCard({ booking, onSaved }) {
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [ic, setIc] = useState('');
  const [licence, setLicence] = useState('');
  const [saving, setSaving] = useState(false);

  function startEdit() {
    setName(booking.driver_name || '');
    setIc(booking.driver_ic || '');
    setLicence(booking.driver_licence || '');
    setEditing(true);
  }

  async function save(clear = false) {
    setSaving(true);
    try {
      const { error } = await supabase.rpc('bubatrent_admin_set_booking_driver', {
        p_booking_id: booking.id,
        p_name: clear ? null : name,
        p_ic: clear ? null : ic,
        p_licence: clear ? null : licence,
      });
      if (error) throw error;
      toast.success(
        clear || !name.trim()
          ? 'Driver removed: the renter drives.'
          : 'Driver saved. It shows on the agreement.'
      );
      setEditing(false);
      onSaved?.();
    } catch (err) {
      toast.error(friendlyDbError(err));
    } finally {
      setSaving(false);
    }
  }

  const input =
    'w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50';

  return (
    <div className="glass-card mb-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <UserCheck className="w-6 h-6 shrink-0 text-violet-400" />
          <div>
            <p className="text-sm font-medium text-white">Driver</p>
            <p className="text-xs text-slate-500">
              {booking.driver_name
                ? `${booking.driver_name}${booking.driver_ic ? ` (${booking.driver_ic})` : ''}${booking.driver_licence ? ` · ${booking.driver_licence}` : ''} · set ${formatDateTime(booking.driver_set_at)}`
                : 'The renter drives. Add a driver if someone else drives; it shows on the agreement.'}
            </p>
          </div>
        </div>
        {!editing && (
          <button
            onClick={startEdit}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 transition-colors whitespace-nowrap"
          >
            {booking.driver_name ? 'Change Driver' : 'Add Driver'}
          </button>
        )}
      </div>

      {editing && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            className={input}
            placeholder="Driver's name (as on IC)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={input}
            placeholder="IC number"
            value={ic}
            onChange={(e) => setIc(e.target.value)}
          />
          <input
            className={`${input} sm:col-span-2`}
            placeholder="Licence, e.g. Lesen D + GDL D, sah hingga 30/07/2027"
            value={licence}
            onChange={(e) => setLicence(e.target.value)}
          />
          <div className="sm:col-span-2 flex flex-wrap gap-2">
            <button
              onClick={() => save(false)}
              disabled={saving || !name.trim()}
              className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Driver
            </button>
            {booking.driver_name && (
              <button
                onClick={() => save(true)}
                disabled={saving}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
              >
                Remove Driver
              </button>
            )}
            <button
              onClick={() => setEditing(false)}
              disabled={saving}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-white/5 text-slate-300 hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
