import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';
import { formatMYR } from '../utils/pricing';
import { documentDate, formatDateAndTime } from '../utils/dates';
import { compactPlate, documentTitle, formatPhone, realEmail } from '../utils/format';
import { useCarContact } from '../hooks/useCars';
import { RENTAL_CHANGES_SELECT } from '../utils/rent';
import {
  RECEIPT_PURPOSES,
  balanceAfter,
  paymentMethodLabel,
  receiptNumber,
  receiptPayments,
  refundNumber,
} from '../utils/receipts';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../components/Toast';
import { Printer, ArrowLeft } from 'lucide-react';
import { BUBAT_NAME, companyDetails } from '../data/company';
import { bookingReference } from '../data/paymentAccounts';

// One official receipt: a payment received for a booking (deposit, rent or
// charges), or a refund paid back to the customer. /booking/:id/receipt/:receiptId,
// where receiptId is the payment's id or the refund's credit transaction id.
export default function Receipt() {
  const { id, receiptId } = useParams();
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [booking, setBooking] = useState(null);
  const [fleet, setFleet] = useState(null);
  const [payment, setPayment] = useState(null);
  const [refund, setRefund] = useState(null);
  const [loading, setLoading] = useState(true);
  const contact = useCarContact(booking?.car_id);

  useEffect(() => {
    if (authLoading) return;
    if (!isAdmin && !user) {
      navigate('/login?returnTo=' + encodeURIComponent(`/booking/${id}/receipt/${receiptId}`));
      return;
    }

    async function fetchData() {
      try {
        let query = supabase
          .from('bubatrent_booking_bookings')
          .select(
            '*, bubatrent_booking_cars(*), bubatrent_booking_payments(*), bubatrent_booking_workshop_payments(*), ' +
              RENTAL_CHANGES_SELECT
          )
          .eq('id', id);
        if (!isAdmin && user?.id) query = query.eq('user_id', user.id);
        const { data: bookingData, error: bErr } = await query.maybeSingle();
        if (bErr) throw bErr;

        const paid = bookingData
          ? receiptPayments(bookingData).find((p) => p.id === receiptId)
          : null;
        let refunded = null;
        if (bookingData && !paid) {
          const { data: tx, error: tErr } = await supabase
            .from('bubatrent_booking_credit_transactions')
            .select('*')
            .eq('id', receiptId)
            .eq('booking_id', id)
            .eq('type', 'payout')
            .maybeSingle();
          if (tErr) throw tErr;
          refunded = tx;
        }
        if (!bookingData || (!paid && !refunded)) {
          toast.error('Receipt not found.');
          navigate(isAdmin ? '/admin/bookings' : '/my-bookings');
          return;
        }
        setBooking(bookingData);
        setPayment(paid || null);
        setRefund(refunded);

        if (bookingData.fleet_group_id) {
          const { data: fleetData } = await supabase
            .from('bubatrent_booking_fleet_groups')
            .select('*')
            .eq('id', bookingData.fleet_group_id)
            .maybeSingle();
          setFleet(fleetData);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load receipt.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id, receiptId, user, isAdmin, authLoading, navigate, toast]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  if (!booking || (!payment && !refund)) return null;

  const car = booking.bubatrent_booking_cars;
  const isRefund = !!refund;
  const number = isRefund ? refundNumber(refund.id) : receiptNumber(payment.id);
  const amount = isRefund ? Math.abs(Number(refund.amount)) : Number(payment.amount);
  const paidAt = isRefund ? refund.created_at : payment.created_at;
  const purpose = RECEIPT_PURPOSES[isRefund ? 'refund' : payment.payment_type] || {
    ms: 'Bayaran',
    en: 'Payment',
  };
  const method = paymentMethodLabel(isRefund ? refund.payment_method : payment.payment_method);
  const balance = isRefund ? null : balanceAfter(booking, payment);
  const invoiceNumber = `INV-${booking.id.slice(0, 8).toUpperCase()}`;
  const companyName = fleet?.name || BUBAT_NAME;
  // A fleet that didn't load prints no registration rather than another's
  const company = fleet || !booking.fleet_group_id ? companyDetails(fleet) : null;
  const contactPhone = formatPhone(
    contact?.whatsapp || fleet?.support_whatsapp || fleet?.support_phone || '60194961568'
  );
  const vehicle = `${car?.brand || ''} ${car?.model || ''}`.trim();

  return (
    <div className="min-h-screen py-8 px-4 print:min-h-0 print:py-0 print:px-1">
      {/* Also the file name of Print / Save PDF */}
      <title>
        {documentTitle(
          isRefund ? 'Rent2Go Refund' : 'Rent2Go Receipt',
          number,
          compactPlate(car?.plate_number),
          booking.customer_name
        )}
      </title>
      <div className="max-w-3xl mx-auto">
        {/* Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between mb-6 print:hidden">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 transition-colors"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>

        <div className="bg-white text-gray-900 rounded-2xl shadow-xl p-8 sm:p-10 print:rounded-none print:shadow-none print:p-0">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8 print:mb-4 pb-6 print:pb-4 border-b-2 border-gray-200">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{companyName}</h1>
              {company && (
                <>
                  <p className="text-sm text-gray-500 mt-1">No. SSM: {company.ssm}</p>
                  {company.address.map((line, i) => (
                    <p key={line} className={`text-xs text-gray-400 ${i === 0 ? 'mt-1' : ''}`}>
                      {line}
                    </p>
                  ))}
                </>
              )}
              <p className={`text-xs text-gray-400 ${company ? '' : 'mt-1'}`}>
                Tel: {contactPhone}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-3xl font-bold text-emerald-600">
                {isRefund ? 'BAYARAN BALIK' : 'RESIT'}
              </p>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                {isRefund ? 'Refund' : 'Official Receipt'}
              </p>
              <p className="text-sm text-gray-500 font-mono mt-1">{number}</p>
              <p className="text-xs text-gray-400 mt-2">Tarikh / Date: {documentDate(paidAt)}</p>
              <p className="inline-block mt-3 px-3 py-1 rounded-md border-2 text-xs font-bold uppercase tracking-wide border-green-600 text-green-700 bg-green-50">
                {isRefund ? 'Dibayar Balik / Refunded' : 'Diterima / Received'}
              </p>
            </div>
          </div>

          {/* Who and what for */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 print:mb-4">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                {isRefund ? 'Dibayar Kepada / Paid To' : 'Diterima Daripada / Received From'}
              </p>
              <p className="text-sm font-semibold text-gray-900">
                {booking.customer_name || 'Customer'}
              </p>
              {/* A walk-in's placeholder login email isn't printed */}
              <p className="text-xs text-gray-500">{realEmail(booking.customer_email)}</p>
              <p className="text-xs text-gray-500">{booking.customer_phone || ''}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Butiran Sewaan / Rental Info
              </p>
              <p className="text-xs text-gray-500">
                Kenderaan: <span className="text-gray-800 font-medium">{vehicle || '—'}</span>
              </p>
              <p className="text-xs text-gray-500">
                No. Pendaftaran:{' '}
                <span className="text-gray-800 font-medium">{car?.plate_number || '—'}</span>
              </p>
              <p className="text-xs text-gray-500">
                Tempoh:{' '}
                <span className="text-gray-800 font-medium">
                  {formatDateAndTime(booking.pickup_date, booking.pickup_time)} →{' '}
                  {formatDateAndTime(booking.return_date, booking.return_time)}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                Invois / Invoice:{' '}
                <span className="text-gray-800 font-mono font-medium">{invoiceNumber}</span>
              </p>
            </div>
          </div>

          {/* The payment */}
          <div className="mb-8 print:mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 print:py-1.5 text-xs font-semibold text-gray-400 uppercase">
                    Keterangan / Description
                  </th>
                  <th className="text-right py-3 print:py-1.5 text-xs font-semibold text-gray-400 uppercase">
                    Jumlah / Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 print:py-2">
                    <p className="font-medium text-gray-900">
                      {purpose.ms} / {purpose.en}
                    </p>
                    <p className="text-xs text-gray-400">
                      {isRefund
                        ? refund.description
                        : payment.payment_type === 'deposit'
                          ? 'Dikembalikan selepas pemeriksaan kenderaan / Refundable after the vehicle is checked'
                          : `${vehicle} (${car?.plate_number || '—'})`}
                    </p>
                  </td>
                  <td className="py-3 print:py-2 text-right font-medium text-gray-900">
                    {formatMYR(amount)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Amount, how it was paid, what is left */}
          <div className="flex justify-end mb-8 print:mb-4">
            <div className="w-full sm:w-80 space-y-2 print:space-y-1">
              <div className="flex justify-between items-baseline border-b-2 border-gray-200 pb-2">
                <span className="font-bold text-gray-900">
                  {isRefund ? 'JUMLAH DIBAYAR BALIK / REFUNDED' : 'JUMLAH DITERIMA / RECEIVED'}
                </span>
                <span className="font-bold text-emerald-600 text-lg">{formatMYR(amount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Kaedah / Method</span>
                <span className="text-gray-900 font-medium">
                  {method.ms} / {method.en}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Rujukan tempahan / Booking ref.</span>
                <span className="text-gray-900 font-mono font-medium">
                  {bookingReference(booking.id)}
                </span>
              </div>
              {balance !== null && (
                <div className="flex justify-between text-sm pt-1">
                  <span className="text-gray-500">
                    {payment.payment_type === 'charge'
                      ? 'Baki caj selepas bayaran ini / Charges left after this payment'
                      : 'Baki selepas bayaran ini / Balance after this payment'}
                  </span>
                  <span
                    className={`font-semibold ${balance > 0 ? 'text-red-600' : 'text-green-700'}`}
                  >
                    {balance > 0 ? formatMYR(balance) : 'RM 0 (selesai / settled)'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-6 print:pt-3 text-center text-xs text-gray-400">
            <p className="font-medium text-gray-500 mb-1">
              Terima kasih kerana memilih {companyName}!
            </p>
            <p>
              {isRefund
                ? 'Bukti bayaran balik ini dijana secara automatik oleh sistem Rent2Go. Tidak perlu tandatangan.'
                : 'Resit ini dijana secara automatik oleh sistem Rent2Go. Tidak perlu tandatangan.'}
            </p>
            <p>
              {isRefund
                ? 'Computer-generated refund record, no signature required.'
                : 'Computer-generated receipt, no signature required.'}
            </p>
            <p>Untuk sebarang pertanyaan, sila hubungi {contactPhone}.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
