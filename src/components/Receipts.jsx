import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Eye, FileImage, Undo2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { uploadFileRobust } from '../lib/uploadHelper';
import { useAuth } from '../hooks/useAuth';
import { fetchFleetCredits, creditWith } from '../hooks/useAdmin';
import { useToast } from './Toast';
import { friendlyDbError } from '../utils/dbErrors';
import { formatDateTime } from '../utils/dates';
import { formatMYR } from '../utils/pricing';
import { RECEIPT_PURPOSES, bookingReceipts } from '../utils/receipts';

// The booking's invoice and its official receipts (admin booking page): one
// receipt per payment received and one per refund paid back. Staff record a
// refund here when they pay a customer back from their credit, so the
// customer gets a refund receipt too.

const BUCKET = 'customer-documents';

function useRefundData(booking) {
  const { data, refetch } = useQuery({
    queryKey: ['booking-refunds', booking.id],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from('bubatrent_booking_credit_transactions')
        .select('*')
        .eq('booking_id', booking.id)
        .eq('type', 'payout');
      if (error) throw error;
      let credit = 0;
      if (booking.user_id && booking.fleet_group_id) {
        const balances = await fetchFleetCredits(booking.fleet_group_id, [booking.user_id]);
        credit = creditWith(balances, booking.user_id, booking.fleet_group_id);
      }
      return { refunds: rows || [], credit };
    },
  });
  return { refunds: data?.refunds || [], credit: data?.credit || 0, refetch };
}

export function ReceiptsCard({ booking, onChanged }) {
  const toast = useToast();
  const { user } = useAuth();
  const { refunds, credit, refetch } = useRefundData(booking);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank_transfer');
  const [reference, setReference] = useState('');
  const [slip, setSlip] = useState(null);
  const [busy, setBusy] = useState(false);

  const receipts = bookingReceipts(booking, refunds);
  const invoiceReady =
    booking.deposit_status === 'verified' || booking.full_payment_status === 'verified';
  const invoiceNumber = `INV-${booking.id.slice(0, 8).toUpperCase()}`;
  const canRefund = !!booking.user_id && credit > 0;

  if (!invoiceReady && receipts.length === 0 && !canRefund) return null;

  async function recordRefund() {
    const amt = Number(amount || credit);
    if (!amt || amt <= 0) {
      toast.error('Enter the amount refunded.');
      return;
    }
    if (amt > credit) {
      toast.error(`The customer has only ${formatMYR(credit)} credit to refund.`);
      return;
    }
    setBusy(true);
    let slipPath = null;
    try {
      if (slip) {
        const ext = slip.name.split('.').pop();
        slipPath = `booking-records/${booking.id}/${Date.now()}_refund.${ext}`;
        const { error: upErr } = await uploadFileRobust(BUCKET, slipPath, slip, toast);
        if (upErr) throw upErr;
      }
      const { error } = await supabase.rpc('bubatrent_admin_record_refund', {
        p_booking_id: booking.id,
        p_amount: amt,
        p_method: method,
        p_reference: reference.trim() || null,
      });
      if (error) throw error;
      // The transfer slip is the refund's proof, kept with the booking's records
      if (slipPath) {
        await supabase.from('bubatrent_booking_records').insert({
          booking_id: booking.id,
          kind: 'refund',
          file_path: slipPath,
          note: `Refund ${formatMYR(amt)} (${method === 'cash' ? 'cash' : 'bank transfer'})${reference.trim() ? `: ${reference.trim()}` : ''}`,
          created_by: user.id,
        });
      }
      toast.success(`Refund of ${formatMYR(amt)} recorded. Its receipt is listed here.`);
      setOpen(false);
      setAmount('');
      setReference('');
      setSlip(null);
      refetch();
      onChanged?.();
    } catch (err) {
      if (slipPath) await supabase.storage.from(BUCKET).remove([slipPath]);
      toast.error(friendlyDbError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-violet-500/5 border border-violet-500/10 rounded-xl p-4 space-y-3">
      <div>
        <p className="text-sm text-white font-medium">Invoice & Receipts</p>
        <p className="text-xs text-slate-500">
          The invoice asks for payment; each receipt proves one payment received or refunded.
        </p>
      </div>

      {invoiceReady && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-slate-300">
            Invoice <span className="font-mono">{invoiceNumber}</span>
          </span>
          <a
            href={`/booking/${booking.id}/invoice`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-colors whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" /> View Invoice
          </a>
        </div>
      )}

      {receipts.length > 0 && (
        <div className="divide-y divide-white/5">
          {receipts.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-2 py-1.5">
              <div className="min-w-0">
                <p className="text-xs text-slate-300">
                  <span className="font-mono">{r.number}</span> ·{' '}
                  {RECEIPT_PURPOSES[r.purpose]?.en || 'Payment'} ·{' '}
                  <span className={r.kind === 'refund' ? 'text-sky-300' : 'text-green-400'}>
                    {r.kind === 'refund' ? '-' : ''}
                    {formatMYR(r.amount)}
                  </span>
                </p>
                <p className="text-[11px] text-slate-500">{formatDateTime(r.date)}</p>
              </div>
              <a
                href={`/booking/${booking.id}/receipt/${r.id}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 whitespace-nowrap"
              >
                <Eye className="w-3.5 h-3.5" /> {r.kind === 'refund' ? 'Refund' : 'Receipt'}
              </a>
            </div>
          ))}
        </div>
      )}

      {canRefund &&
        (open ? (
          <div className="rounded-lg border border-sky-500/20 p-3 space-y-2">
            <p className="text-xs text-sky-300">
              Record money paid back to the customer. They hold {formatMYR(credit)} credit with this
              fleet.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={`Amount (${formatMYR(credit)})`}
                className="input-field !py-1.5 text-xs"
              />
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="input-field !py-1.5 text-xs"
              >
                <option value="bank_transfer">Bank transfer</option>
                <option value="cash">Cash</option>
              </select>
            </div>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Reference, e.g. DuitNow 19 Dec 10:24pm, ref 1797..."
              className="input-field !py-1.5 text-xs w-full"
            />
            <label className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors overflow-hidden">
              <input
                type="file"
                accept="image/*,.pdf"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                onChange={(e) => setSlip(e.target.files[0] || null)}
              />
              <FileImage className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-300 truncate">
                {slip?.name || 'Transfer slip (kept under Records)'}
              </span>
            </label>
            <div className="flex gap-2">
              <button
                onClick={recordRefund}
                disabled={busy}
                className="px-3 py-1.5 rounded-lg text-xs bg-sky-500/15 text-sky-300 hover:bg-sky-500/25 transition-colors disabled:opacity-50"
              >
                {busy ? 'Saving...' : 'Record Refund'}
              </button>
              <button
                onClick={() => setOpen(false)}
                disabled={busy}
                className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-slate-400 hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 transition-colors"
          >
            <Undo2 className="w-3.5 h-3.5" /> Record Refund ({formatMYR(credit)} credit)
          </button>
        ))}
    </div>
  );
}
