/**
 * Phone number standardization utilities — Malaysia default
 *
 * Rules:
 *  - Strip spaces, dashes, parentheses
 *  - 0194961568  → +60194961568
 *  - 60194961568 → +60194961568
 *  - +601...     → keep as-is
 *  - +65...      → keep as-is (an explicit country code is never rewritten)
 */

export function normalizePhone(raw) {
  if (!raw) return '';
  const trimmed = raw.trim();
  // Explicit international number: keep the country code the user typed
  if (trimmed.startsWith('+')) return '+' + trimmed.replace(/\D/g, '');

  let cleaned = trimmed.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    // Local format: 0194961568 → 60194961568
    cleaned = '60' + cleaned.slice(1);
  }
  if (!cleaned.startsWith('60') && cleaned.length >= 9 && cleaned.length <= 11) {
    // Assume Malaysian if 9-11 digits without country code
    cleaned = '60' + cleaned;
  }
  return '+' + cleaned;
}

/**
 * WhatsApp chat link for a phone number (wa.me needs the full number, digits only),
 * or null when the number is too short to be real.
 */
export function whatsAppLink(raw) {
  const digits = normalizePhone(raw || '').replace(/\D/g, '');
  return digits.length >= 9 ? `https://wa.me/${digits}` : null;
}

/** A WhatsApp username such as @mamaLong25 (shown instead of a hidden number). */
export function isWhatsAppUsername(raw) {
  return /^@[A-Za-z0-9._]{3,35}$/.test((raw || '').trim());
}

/**
 * An admin's alternative number for a customer, tidied for saving: a WhatsApp
 * @username as typed, or a phone number in +60 form. Returns { value } or
 * { error }; an empty entry is { value: null }.
 */
export function tidyAltPhone(raw) {
  const text = (raw || '').trim();
  if (!text) return { value: null };
  if (text.startsWith('@')) {
    return isWhatsAppUsername(text)
      ? { value: text }
      : {
          error:
            'A WhatsApp username starts with @ and has 3 to 35 letters, numbers, dots or underscores.',
        };
  }
  const phone = normalizePhone(text);
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    return {
      error: 'Enter the alternative number in full (e.g. 0191234567), or a WhatsApp @username.',
    };
  }
  return { value: phone };
}

export function isValidMYPhone(normalized) {
  if (!normalized) return false;
  // Malaysian mobile: +60 1X-XXX XXXX (10-11 digits after +60)
  // Landline: +60 X-XXX XXXX
  const digits = normalized.replace(/\D/g, '');
  // Should start with 60, total 11-12 digits (60 + 9-10 local digits)
  return /^60[1-9]\d{7,9}$/.test(digits);
}
