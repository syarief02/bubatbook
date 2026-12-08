/**
 * Turn database errors into messages an admin or customer can act on.
 */
export function friendlyDbError(err) {
  // exclusion_violation from bubatrent_bookings_no_overlap
  if (err?.code === '23P01') {
    return 'Those dates overlap with another booking for this car. If one rental ends and the next starts on the same day, set the return time of the first and the pick-up time of the next (both are needed). If it is an unpaid online checkout (Hold), it frees up within 24 hours, or you can cancel it in Bookings.';
  }
  // foreign_key_violation when deleting a car that has history
  if (err?.code === '23503' && /bubatrent_booking_car_documents/.test(err.message || '')) {
    return 'This car has road tax or insurance records, so it can’t be deleted. Set Available to No instead.';
  }
  if (err?.code === '23503' && /bubatrent_booking_bookings/.test(err.message || '')) {
    return 'This car has bookings, so it can’t be deleted. Set Available to No instead.';
  }
  // check_violation on the bank details (the forms check them first)
  if (err?.code === '23514' && /bubatrent_profile_bank_/.test(err.message || '')) {
    return 'Please check the bank details: bank, account number (6 to 20 digits) and account holder name are all needed.';
  }
  // No reply from the server at all (Chrome: "Failed to fetch", Safari: "Load failed")
  if (/^(TypeError: )?(failed to fetch|load failed)$/i.test(err?.message || '')) {
    return 'Couldn’t reach our server. Please check your internet connection and try again.';
  }
  return err?.message || 'Something went wrong. Please try again.';
}
