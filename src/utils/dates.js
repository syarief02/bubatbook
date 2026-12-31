import { format, parseISO, differenceInDays, addDays, isBefore, isToday } from 'date-fns';
import { ms } from 'date-fns/locale/ms';
import i18n from '../i18n';

// Month names in the site's language ("12 Dis 2026" in BM)
const localeOpts = () => (i18n.language === 'ms' ? { locale: ms } : undefined);

export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return format(parseISO(dateStr), 'dd MMM yyyy', localeOpts());
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  try {
    return format(parseISO(dateStr), 'dd/MM/yy');
  } catch {
    return dateStr;
  }
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '';
  try {
    return format(parseISO(dateStr), 'dd MMM yyyy, HH:mm', localeOpts());
  } catch {
    return dateStr;
  }
}

export function getTodayString() {
  return format(new Date(), 'yyyy-MM-dd');
}

/**
 * First and last day (YYYY-MM-DD, local time) of a report period: 'today',
 * 'month' (the whole calendar month), 'year' (1 Jan to 31 Dec of this year),
 * 'lastYear' (the whole of last year),
 * 'custom' (either end may be blank) or anything else for all time. A blank
 * end means open-ended.
 */
export function periodRange(preset, start = '', end = '') {
  const today = getTodayString();
  if (preset === 'today') return { from: today, to: today };
  if (preset === 'month') {
    const [y, m] = today.split('-').map(Number);
    const lastDay = new Date(y, m, 0).getDate();
    return { from: `${today.slice(0, 8)}01`, to: `${today.slice(0, 8)}${lastDay}` };
  }
  if (preset === 'year' || preset === 'lastYear') {
    const y = Number(today.slice(0, 4)) - (preset === 'lastYear' ? 1 : 0);
    return { from: `${y}-01-01`, to: `${y}-12-31` };
  }
  if (preset === 'custom') return { from: start || '', to: end || '' };
  return { from: '', to: '' };
}

/** Whether a date (YYYY-MM-DD, or a timestamp) falls in a periodRange(). */
export function inPeriod(date, { from, to }) {
  const day = String(date || '').slice(0, 10);
  return (!from || day >= from) && (!to || day <= to);
}

export function getTomorrowString() {
  return format(addDays(new Date(), 1), 'yyyy-MM-dd');
}

export function getDaysDifference(start, end) {
  if (!start || !end) return 0;
  return differenceInDays(parseISO(end), parseISO(start));
}

/**
 * A booking time ("14:00" or "14:00:00", Malaysia time) as "2:00pm"; '' when
 * not set. Malay uses the same format ("2:00pm" reads the same in BM).
 */
export function formatTime(time) {
  if (!time) return '';
  const [h, m] = String(time).split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return '';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
}

/** A booking date with its time when set: "09 Dec 2026, 2:00pm". */
export function formatDateAndTime(dateStr, time) {
  const day = formatDate(dateStr);
  const at = formatTime(time);
  return at ? `${day}, ${at}` : day;
}

/**
 * The date on a document (invoice, receipt) as dd/mm/yyyy in Malaysia:
 * the day it was issued or paid, so it stays the same whenever it is opened.
 */
export function documentDate(timestamp) {
  if (!timestamp) return '';
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/** Today's date (YYYY-MM-DD) and the time (HH:MM) in Malaysia. */
export function malaysiaNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kuala_Lumpur',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

/**
 * Where the return goes when the pick-up time changes: a rental is due back
 * 24 hours (times the days) after the car goes out, so the return moves by
 * the same amount and keeps the rental's length. Without both old times the
 * return is at the pick-up time on the return day. The database does the
 * same (bubatrent_sync_return_time) when only the pick-up time is saved.
 */
export function returnFollowingPickup({ oldPickupTime, newPickupTime, returnDate, returnTime }) {
  const toMinutes = (t) => {
    const [h, m] = String(t).split(':').map(Number);
    return h * 60 + m;
  };
  if (!newPickupTime) return { returnDate, returnTime };
  if (!oldPickupTime || !returnTime || !returnDate)
    return { returnDate, returnTime: newPickupTime };
  const total = toMinutes(returnTime) + toMinutes(newPickupTime) - toMinutes(oldPickupTime);
  const dayShift = Math.floor(total / (24 * 60));
  const minutes = total - dayShift * 24 * 60;
  return {
    returnDate: dayShift
      ? format(addDays(parseISO(returnDate), dayShift), 'yyyy-MM-dd')
      : returnDate,
    returnTime: `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`,
  };
}

/**
 * The time to suggest when marking a car picked up: now, if it is the
 * pick-up day; otherwise the booked pick-up time.
 */
export function suggestedPickupTime(booking) {
  const now = malaysiaNow();
  if (booking?.pickup_date === now.date) return now.time;
  return booking?.pickup_time?.slice(0, 5) || '';
}

/**
 * The pick-up times customers can choose: every half hour, 7:00am to 11:00pm
 * (the database accepts the same).
 */
export const PICKUP_TIMES = Array.from({ length: 33 }, (_, i) => {
  const minutes = 7 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${minutes % 60 ? '30' : '00'}`;
});

/**
 * How long a booking lasts. With both times set it counts in hours (2pm Wed to
 * 2am Fri is 1 day 12 hours); otherwise in days by the dates, as before.
 * `days` may be fractional (1.5); `whole` says it is a whole number of days.
 */
export function bookingDuration(booking) {
  const dateDays = Math.max(0, getDaysDifference(booking?.pickup_date, booking?.return_date));
  if (!booking?.pickup_time || !booking?.return_time) {
    return { days: dateDays, fullDays: dateDays, hours: 0, whole: true };
  }
  const toMinutes = (t) => {
    const [h, m] = String(t).split(':').map(Number);
    return h * 60 + m;
  };
  const totalMinutes =
    dateDays * 24 * 60 + toMinutes(booking.return_time) - toMinutes(booking.pickup_time);
  const totalHours = Math.max(0, Math.round(totalMinutes / 60));
  const fullDays = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  return { days: totalHours / 24, fullDays, hours, whole: hours === 0 };
}

/**
 * A booking's length in Malay for the agreement and invoice: "2 hari",
 * "1 hari 12 jam", "12 jam".
 */
export function formatDurationMs({ fullDays, hours }) {
  const parts = [];
  if (fullDays) parts.push(`${fullDays} hari`);
  if (hours) parts.push(`${hours} jam`);
  return parts.join(' ') || '0 hari';
}

export function isDateInPast(dateStr) {
  if (!dateStr) return false;
  return isBefore(parseISO(dateStr), new Date()) && !isToday(parseISO(dateStr));
}

export function formatTimeRemaining(expiresAt) {
  if (!expiresAt) return '';
  const now = new Date();
  const expiry = new Date(expiresAt);
  const diff = expiry.getTime() - now.getTime();

  if (diff <= 0) return 'Expired';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  const mmss = `${minutes.toString().padStart(hours ? 2 : 1, '0')}:${seconds.toString().padStart(2, '0')}`;

  return hours ? `${hours}:${mmss}` : mmss;
}
