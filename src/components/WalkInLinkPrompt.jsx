import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabase';

// Complete Profile looks for a counter (walk-in) record only when the customer
// saves their mobile number. If the admin adds that number to the counter
// record later, ask once a visit (at most once a day per account) for the IC
// so the two accounts can still be linked. The IC step has "Skip for now".
const ASK_EVERY_MS = 24 * 60 * 60 * 1000;
const NOT_ON = ['/complete-profile', '/login', '/signup', '/reset-password'];

function askedKey(userId) {
  return `rent2go:walk-in-link-asked:${userId}`;
}

function askedRecently(userId) {
  try {
    return Date.now() - Number(localStorage.getItem(askedKey(userId)) || 0) < ASK_EVERY_MS;
  } catch {
    return false;
  }
}

function markAsked(userId) {
  try {
    localStorage.setItem(askedKey(userId), String(Date.now()));
  } catch {
    // Private mode: ask again next visit
  }
}

export default function WalkInLinkPrompt() {
  const { user, profile, loading, realIsAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const checkedFor = useRef(null);
  // The page to come back to after the IC step, kept current while the check runs
  const here = useRef('');
  useEffect(() => {
    here.current = location.pathname + location.search;
  }, [location.pathname, location.search]);

  const userId = user?.id;
  const ready = !loading && !!userId && !!profile?.phone && !realIsAdmin;
  const blocked = NOT_ON.some((path) => location.pathname.startsWith(path));

  useEffect(() => {
    if (!ready || blocked || checkedFor.current === userId) return;
    checkedFor.current = userId;
    if (askedRecently(userId)) return;

    supabase.rpc('bubatrent_walk_in_link_waiting').then(({ data, error }) => {
      if (error || data !== true) return;
      markAsked(userId);
      navigate(`/complete-profile?link=1&returnTo=${encodeURIComponent(here.current)}`);
    });
  }, [ready, blocked, userId, navigate]);

  return null;
}
