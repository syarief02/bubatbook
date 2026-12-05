-- =====================================================================
-- Ask a signed-in customer for their IC when a counter record waits (2026-12-05)
--
-- bubatrent_save_mobile looks for a counter (walk-in) record only at the
-- moment the customer saves their mobile number. When the admin adds that
-- number to the counter record afterwards, the site never asked again and
-- the two accounts stayed apart (5 Dec 2026: a customer signed in with
-- Google at 9:26am; his number reached the counter record at 9:55am).
--
-- bubatrent_walk_in_link_waiting(): true when the caller is a customer with
-- a mobile number, and a never-used counter record with the same number is
-- waiting (if the caller already has an IC, the record's IC must match it,
-- or linking would only end in "needs admin"). The site then shows the
-- existing IC step. Linking is unchanged: bubatrent_link_walk_in_by_ic
-- still needs the IC. Nothing about the record is returned, and the answer
-- is false once today's wrong-IC limit is reached.
-- =====================================================================

begin;

create or replace function public.bubatrent_walk_in_link_waiting()
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_me public.bubatrent_booking_profiles;
  v_digits text;
begin
  if v_uid is null then
    return false;
  end if;

  select * into v_me from public.bubatrent_booking_profiles where id = v_uid;
  if not found or v_me.role <> 'customer' then
    return false;
  end if;

  v_digits := public.bubatrent_phone_digits(v_me.phone);
  if length(v_digits) < 9 then
    return false;
  end if;

  -- Same limits as bubatrent_link_walk_in_by_ic: once locked, stop asking
  if (select count(*) from public.bubatrent_booking_link_attempts
       where user_id = v_uid and kind = 'ic' and not success
         and created_at > now() - interval '1 day') >= 5
     or (select count(*) from public.bubatrent_booking_link_attempts
          where phone_digits = v_digits and kind = 'ic' and not success
            and created_at > now() - interval '1 day') >= 10 then
    return false;
  end if;

  return exists (
    select 1
      from public.bubatrent_booking_profiles p
     where p.id <> v_uid
       and p.created_by_admin is not null
       and public.bubatrent_phone_digits(p.phone) = v_digits
       and not exists (select 1 from auth.identities i where i.user_id = p.id)
       and (v_me.ic_number is null
            or public.bubatrent_id_number_key(p.ic_number)
               = public.bubatrent_id_number_key(v_me.ic_number))
  );
end;
$$;

revoke all on function public.bubatrent_walk_in_link_waiting() from public, anon;
grant execute on function public.bubatrent_walk_in_link_waiting() to authenticated;

commit;
