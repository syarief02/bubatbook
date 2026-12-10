import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useFleet } from '../../hooks/useFleet';
import {
  useAdminCustomers,
  updateUserRole,
  getCustomerBookings,
  verifyCustomer,
  unverifyCustomer,
  rejectVerification,
} from '../../hooks/useAdmin';
import AdminLayout from '../../components/AdminLayout';
import WhatsAppPhone from '../../components/WhatsAppPhone';
import AltPhone from '../../components/AltPhone';
import { tidyAltPhone } from '../../utils/phoneUtils';
import BookingStatusBadge from '../../components/BookingStatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { formatDate, getTodayString } from '../../utils/dates';
import { formatMYR } from '../../utils/pricing';
import {
  Search,
  Users,
  Shield,
  ShieldOff,
  Mail,
  Phone,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileCheck,
  Wallet,
  Edit3,
  FileImage,
  FileText,
  Loader2,
  UserPlus,
  Landmark,
  RefreshCw,
  ChevronRight,
} from 'lucide-react';
import { useToast } from '../../components/Toast';
import { supabase } from '../../lib/supabase';
import { uploadFileRobust } from '../../lib/uploadHelper';

import { SignedLink, SignedImage } from '../../components/SignedFile';
import BankDetailsFields from '../../components/BankDetailsFields';
import VerificationUpdateReview from '../../components/VerificationUpdateReview';
import { bankDetailsError, bankForSave, bankFromProfile, hasBankDetails } from '../../utils/banks';
import { licenceTypeLabel } from '../../utils/licenceTypes';
export default function Customers() {
  const { user, isSuperAdmin } = useAuth();
  const { activeFleetId, isSuperGroup } = useFleet();
  const toast = useToast();
  const [searchParams] = useSearchParams();
  // Customer History links here with ?search=<name>
  const [search, setSearch] = useState(() => searchParams.get('search') || '');
  const [roleFilter, setRoleFilter] = useState('ALL');
  // The dashboard links here with ?verification=pending
  const [verificationFilter, setVerificationFilter] = useState(() =>
    ['verified', 'not_verified', 'pending', 'renewal'].includes(searchParams.get('verification'))
      ? searchParams.get('verification')
      : 'ALL'
  );
  // ?credit=1 (from the dashboard): customers holding credit, to refund or keep
  const [creditOnly, setCreditOnly] = useState(() => searchParams.get('credit') === '1');
  const [debouncedSearch, setDebouncedSearch] = useState(() => searchParams.get('search') || '');
  // A booking page links here with ?open=<customer id>: that customer starts opened
  const openId = searchParams.get('open');
  const [expandedId, setExpandedId] = useState(() => openId || null);
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(() => Boolean(openId));
  const [roleChanging, setRoleChanging] = useState(null);
  const [confirmRole, setConfirmRole] = useState(null);
  const [verifyChanging, setVerifyChanging] = useState(null);
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectConfirm, setShowRejectConfirm] = useState(null);
  const [deductAmount, setDeductAmount] = useState('');
  const [deductReason, setDeductReason] = useState('');
  const [deductingId, setDeductingId] = useState(null);

  // Edit customer details
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editFiles, setEditFiles] = useState({ ic: null, licence: null, gdl: null });
  const [savingEdit, setSavingEdit] = useState(false);

  // Add credit
  const [addCreditForm, setAddCreditForm] = useState({});
  const [addingCredit, setAddingCredit] = useState(null);

  const STATES = [
    'Johor',
    'Kedah',
    'Kelantan',
    'Melaka',
    'Negeri Sembilan',
    'Pahang',
    'Perak',
    'Perlis',
    'Pulau Pinang',
    'Sabah',
    'Sarawak',
    'Selangor',
    'Terengganu',
    'W.P. Kuala Lumpur',
    'W.P. Labuan',
    'W.P. Putrajaya',
  ];

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { customers, loading, refetch } = useAdminCustomers({
    search: debouncedSearch,
    role: roleFilter,
    fleetId: activeFleetId,
    verification: verificationFilter !== 'ALL' ? verificationFilter : undefined,
    credit: creditOnly,
  });

  // The customer opened from a booking page: load their bookings
  useEffect(() => {
    if (!openId) return;
    getCustomerBookings(openId)
      .then(setBookings)
      .catch(() => setBookings([]))
      .finally(() => setBookingsLoading(false));
  }, [openId]);

  async function handleExpand(customerId) {
    if (expandedId === customerId) {
      setExpandedId(null);
      setBookings([]);
      return;
    }
    setExpandedId(customerId);
    setBookingsLoading(true);
    try {
      const data = await getCustomerBookings(customerId);
      setBookings(data);
    } catch {
      setBookings([]);
    } finally {
      setBookingsLoading(false);
    }
  }

  async function handleRoleChange(customerId, newRole) {
    if (customerId === user?.id) return;
    if (!isSuperAdmin) return; // Only super admins can change roles
    setRoleChanging(customerId);
    try {
      await updateUserRole(customerId, newRole, user.id);
      await refetch();
      setConfirmRole(null);
    } catch (err) {
      toast.error('Failed to update role: ' + err.message);
    } finally {
      setRoleChanging(null);
    }
  }

  async function handleVerifyToggle(customerId, currentlyVerified) {
    setVerifyChanging(customerId);
    try {
      if (currentlyVerified) {
        await unverifyCustomer(customerId, user.id);
        toast.success('Verification revoked');
      } else {
        await verifyCustomer(customerId, user.id);
        toast.success('Customer verified!');
      }
      await refetch();
    } catch (err) {
      toast.error('Failed: ' + err.message);
    } finally {
      setVerifyChanging(null);
    }
  }

  async function handleRejectVerification(customerId) {
    setRejectingId(customerId);
    try {
      await rejectVerification(customerId, user.id, rejectReason || 'Documents rejected by admin');
      toast.success('Verification rejected — customer must re-upload documents');
      await refetch();
      setShowRejectConfirm(null);
      setRejectReason('');
    } catch (err) {
      toast.error('Failed to reject: ' + err.message);
    } finally {
      setRejectingId(null);
    }
  }

  return (
    <AdminLayout title="Customer Management">
      {/* Filters */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field !pl-10"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input-field !py-1.5 !px-3 text-xs w-40"
          >
            <option value="ALL">All Roles</option>
            <option value="customer">👤 Customer</option>
            <option value="admin">🛡️ Admin</option>
            <option value="super_admin">🟠 Super Admin</option>
          </select>
          {['ALL', 'verified', 'not_verified', 'pending', 'renewal'].map((v) => (
            <button
              key={v}
              onClick={() => setVerificationFilter(v)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                verificationFilter === v
                  ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              {v === 'ALL'
                ? 'All Status'
                : v === 'verified'
                  ? '✅ Verified'
                  : v === 'not_verified'
                    ? '❌ Not Verified'
                    : v === 'pending'
                      ? '⏳ Pending'
                      : '🔄 Renewals'}
            </button>
          ))}
          <button
            onClick={() => setCreditOnly((v) => !v)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              creditOnly
                ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            💰 Has Credit
          </button>
        </div>
      </div>

      {/* Stats bar + Action buttons */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-4 text-sm text-slate-400">
          <span>
            {customers.length} user{customers.length !== 1 ? 's' : ''} found
          </span>
          <span>•</span>
          <span>
            {customers.filter((c) => c.role === 'admin').length} admin
            {customers.filter((c) => c.role === 'admin').length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex gap-2">
          <a
            href="/admin/customers/create"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 border border-violet-500/30 transition-all"
          >
            <UserPlus className="w-3.5 h-3.5" /> Create Customer
          </a>
          <a
            href="/admin/bookings/create"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-green-500/20 text-green-300 hover:bg-green-500/30 border border-green-500/30 transition-all"
          >
            <CalendarDays className="w-3.5 h-3.5" /> Book for Customer
          </a>
        </div>
      </div>

      {/* Customer List */}
      {loading ? (
        <LoadingSpinner />
      ) : customers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No customers found"
          message={search ? 'Try a different search term' : 'No registered users yet'}
        />
      ) : (
        <div className="space-y-3">
          {customers.map((customer) => (
            <div key={customer.id} className="glass-card">
              {/* Main row */}
              <div
                className="flex items-center gap-4 cursor-pointer p-4 hover:bg-white/[0.02] transition-colors rounded-xl"
                onClick={() => handleExpand(customer.id)}
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    customer.role === 'super_admin'
                      ? 'bg-gradient-to-br from-amber-500 to-orange-600'
                      : customer.role === 'admin'
                        ? 'bg-gradient-to-br from-violet-500 to-indigo-600'
                        : 'bg-gradient-to-br from-slate-600 to-slate-700'
                  }`}
                >
                  <span className="text-white font-semibold text-sm">
                    {(customer.display_name || customer.username || '?')[0].toUpperCase()}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white truncate">
                      {customer.display_name || 'Unnamed'}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        customer.role === 'super_admin'
                          ? 'bg-amber-500/20 text-amber-300'
                          : customer.role === 'admin'
                            ? 'bg-violet-500/20 text-violet-300'
                            : 'bg-slate-700/50 text-slate-400'
                      }`}
                    >
                      {customer.role === 'super_admin' ? 'SUPER ADMIN' : customer.role}
                    </span>
                    {customer.is_verified ? (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-green-500/20 text-green-300 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Verified
                      </span>
                    ) : customer.ic_number ? (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    ) : null}
                    {customer.update_waiting && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 flex items-center gap-1">
                        <RefreshCw className="w-3 h-3" /> Renewal
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                    <span className="flex items-center gap-1 truncate">
                      <Mail className="w-3 h-3" /> {customer.username}
                    </span>
                    {customer.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />{' '}
                        <WhatsAppPhone phone={customer.phone} iconClassName="w-3 h-3" />
                      </span>
                    )}
                    {customer.alt_phone && <AltPhone profile={customer} iconClassName="w-3 h-3" />}
                  </div>
                </div>

                {/* Booking count */}
                <div className="text-right shrink-0 hidden sm:block">
                  <div className="text-lg font-bold text-white">{customer.booking_count}</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wide">Bookings</div>
                </div>

                {/* Joined date */}
                <div className="text-right shrink-0 hidden md:block">
                  <div className="text-xs text-slate-400">
                    {customer.created_at ? formatDate(customer.created_at) : '—'}
                  </div>
                  <div className="text-[10px] text-slate-500">Joined</div>
                </div>

                {/* Expand arrow */}
                <div className="shrink-0 text-slate-500">
                  {expandedId === customer.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </div>

              {/* Expanded detail */}
              {expandedId === customer.id && (
                <div className="border-t border-white/5 p-4 animate-fade-in">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Actions */}
                    <div className="lg:w-64 shrink-0 space-y-4">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Actions
                      </h4>

                      {/* Role management - Super Admin only */}
                      {customer.id === user?.id ? (
                        <p className="text-xs text-slate-500 italic">Cannot change your own role</p>
                      ) : !isSuperAdmin ? (
                        <p className="text-xs text-slate-500 italic">
                          Only Super Admins can manage roles
                        </p>
                      ) : confirmRole?.id === customer.id ? (
                        <div className="glass-card !p-3 border border-yellow-500/20">
                          <div className="flex items-center gap-2 text-yellow-400 text-xs mb-2">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span className="font-medium">
                              Change role to: {confirmRole && confirmRole.newRole}
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleRoleChange(customer.id, confirmRole.newRole)}
                              disabled={roleChanging === customer.id}
                              className="btn-primary text-xs !py-1.5 !px-3 flex-1"
                            >
                              {roleChanging === customer.id ? 'Updating...' : 'Confirm'}
                            </button>
                            <button
                              onClick={() => setConfirmRole(null)}
                              className="btn-secondary text-xs !py-1.5 !px-3"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {customer.role !== 'super_admin' && (
                            <button
                              onClick={() =>
                                setConfirmRole({ id: customer.id, newRole: 'super_admin' })
                              }
                              className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20 transition-all"
                            >
                              <Shield className="w-4 h-4" /> Make Super Admin
                            </button>
                          )}
                          {customer.role !== 'admin' && (
                            <button
                              onClick={() =>
                                setConfirmRole({
                                  id: customer.id,
                                  newRole: customer.role === 'super_admin' ? 'admin' : 'admin',
                                })
                              }
                              className={`flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                                customer.role === 'super_admin'
                                  ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                                  : 'bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 border border-violet-500/20'
                              }`}
                            >
                              {customer.role === 'super_admin' ? (
                                <>
                                  <ShieldOff className="w-4 h-4" /> Demote to Admin
                                </>
                              ) : (
                                <>
                                  <Shield className="w-4 h-4" /> Make Admin
                                </>
                              )}
                            </button>
                          )}
                          {customer.role !== 'customer' && (
                            <button
                              onClick={() =>
                                setConfirmRole({ id: customer.id, newRole: 'customer' })
                              }
                              className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all"
                            >
                              <ShieldOff className="w-4 h-4" /> Remove All Admin Access
                            </button>
                          )}
                        </div>
                      )}

                      {/* Verification & Details */}
                      <>
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-4">
                          Verification & Details
                        </h4>
                        {customer.update_waiting && (
                          <VerificationUpdateReview customer={customer} onReviewed={refetch} />
                        )}
                        {customer.ic_number ||
                        customer.licence_number ||
                        customer.ic_file_path ||
                        customer.licence_file_path ? (
                          <div className="space-y-2">
                            <div className="text-xs text-slate-400 space-y-1">
                              {customer.ic_number && (
                                <p>
                                  <span className="text-slate-500">IC:</span> {customer.ic_number}
                                </p>
                              )}
                              {customer.licence_expiry && (
                                <p>
                                  <span className="text-slate-500">Expiry:</span>{' '}
                                  {formatDate(customer.licence_expiry)}
                                </p>
                              )}
                              {customer.phone && (
                                <p>
                                  <span className="text-slate-500">Phone:</span>{' '}
                                  <WhatsAppPhone phone={customer.phone} />
                                </p>
                              )}
                              {customer.alt_phone && (
                                <p>
                                  <AltPhone profile={customer} />
                                </p>
                              )}
                              <p>
                                <span className="text-slate-500">GDL:</span>{' '}
                                {customer.gdl_expiry ? (
                                  customer.gdl_expiry < getTodayString() ? (
                                    <span className="text-red-400">
                                      expired {formatDate(customer.gdl_expiry)}
                                    </span>
                                  ) : (
                                    `valid until ${formatDate(customer.gdl_expiry)}`
                                  )
                                ) : (
                                  <span className="text-slate-500">
                                    none (needed for commercial vehicles)
                                  </span>
                                )}
                              </p>
                              {customer.gdl_license && customer.gdl_license !== 'NONE' && (
                                <p>
                                  <span className="text-slate-500">Licence type noted:</span>{' '}
                                  {licenceTypeLabel(customer.gdl_license)}
                                </p>
                              )}
                              {(customer.address_line1 || customer.city) && (
                                <p>
                                  <span className="text-slate-500">Address:</span>{' '}
                                  {[
                                    customer.address_line1,
                                    customer.address_line2,
                                    customer.city || customer.address_city,
                                    customer.postcode || customer.address_postcode,
                                    customer.state || customer.address_state,
                                  ]
                                    .filter(Boolean)
                                    .join(', ')}
                                </p>
                              )}
                            </div>

                            {/* Verification Documents */}
                            <div className="mt-3">
                              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                Verification Documents
                              </p>
                              <div className="grid grid-cols-2 gap-2">
                                {/* IC Document */}
                                <div
                                  className={`rounded-xl border p-2 ${customer.ic_file_path ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'}`}
                                >
                                  <p className="text-[10px] text-slate-500 mb-1">IC Document</p>
                                  {customer.ic_file_path ? (
                                    <SignedLink
                                      path={customer.ic_file_path}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="block"
                                    >
                                      {customer.ic_file_path.toLowerCase().endsWith('.pdf') ? (
                                        <div className="flex flex-col items-center justify-center gap-1.5 h-20 rounded-lg bg-red-500/10 text-xs text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer border border-red-500/20">
                                          <FileText className="w-6 h-6" />
                                          <span className="font-semibold text-[11px]">
                                            View IC (PDF)
                                          </span>
                                        </div>
                                      ) : (
                                        <>
                                          <SignedImage
                                            path={customer.ic_file_path}
                                            alt="IC Document"
                                            className="w-full h-20 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                                            onError={(e) => {
                                              e.target.style.display = 'none';
                                              const fallback =
                                                e.target.parentElement.querySelector(
                                                  '.doc-fallback'
                                                );
                                              if (fallback) fallback.style.display = 'flex';
                                            }}
                                          />
                                          <div className="doc-fallback hidden items-center justify-center gap-1 h-20 rounded-lg bg-green-500/10 text-xs text-green-400 hover:bg-green-500/20 transition-colors cursor-pointer">
                                            <FileImage className="w-4 h-4" /> Click to view
                                          </div>
                                        </>
                                      )}
                                    </SignedLink>
                                  ) : (
                                    <p className="text-[10px] text-red-400 flex items-center gap-1">
                                      <AlertTriangle className="w-3 h-3" /> Missing
                                    </p>
                                  )}
                                </div>
                                {/* Licence Document */}
                                <div
                                  className={`rounded-xl border p-2 ${customer.licence_file_path ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/20 bg-red-500/5'}`}
                                >
                                  <p className="text-[10px] text-slate-500 mb-1">Driving Licence</p>
                                  {customer.licence_file_path ? (
                                    <SignedLink
                                      path={customer.licence_file_path}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="block"
                                    >
                                      {customer.licence_file_path.toLowerCase().endsWith('.pdf') ? (
                                        <div className="flex flex-col items-center justify-center gap-1.5 h-20 rounded-lg bg-blue-500/10 text-xs text-blue-400 hover:bg-blue-500/20 transition-colors cursor-pointer border border-blue-500/20">
                                          <FileText className="w-6 h-6" />
                                          <span className="font-semibold text-[11px]">
                                            View Licence (PDF)
                                          </span>
                                        </div>
                                      ) : (
                                        <>
                                          <SignedImage
                                            path={customer.licence_file_path}
                                            alt="Licence Document"
                                            className="w-full h-20 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                                            onError={(e) => {
                                              e.target.style.display = 'none';
                                              const fallback =
                                                e.target.parentElement.querySelector(
                                                  '.doc-fallback'
                                                );
                                              if (fallback) fallback.style.display = 'flex';
                                            }}
                                          />
                                          <div className="doc-fallback hidden items-center justify-center gap-1 h-20 rounded-lg bg-green-500/10 text-xs text-green-400 hover:bg-green-500/20 transition-colors cursor-pointer">
                                            <FileImage className="w-4 h-4" /> Click to view
                                          </div>
                                        </>
                                      )}
                                    </SignedLink>
                                  ) : (
                                    <p className="text-[10px] text-red-400 flex items-center gap-1">
                                      <AlertTriangle className="w-3 h-3" /> Missing
                                    </p>
                                  )}
                                </div>
                                {/* GDL (optional; needed for commercial vehicles) */}
                                <div
                                  className={`rounded-xl border p-2 ${customer.gdl_file_path ? 'border-green-500/20 bg-green-500/5' : 'border-white/10 bg-white/5'}`}
                                >
                                  <p className="text-[10px] text-slate-500 mb-1">GDL</p>
                                  {customer.gdl_file_path ? (
                                    <SignedLink
                                      path={customer.gdl_file_path}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="block"
                                    >
                                      {customer.gdl_file_path.toLowerCase().endsWith('.pdf') ? (
                                        <div className="flex flex-col items-center justify-center gap-1.5 h-20 rounded-lg bg-amber-500/10 text-xs text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer border border-amber-500/20">
                                          <FileText className="w-6 h-6" />
                                          <span className="font-semibold text-[11px]">
                                            View GDL (PDF)
                                          </span>
                                        </div>
                                      ) : (
                                        <SignedImage
                                          path={customer.gdl_file_path}
                                          alt="GDL"
                                          className="w-full h-20 object-cover rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                                        />
                                      )}
                                    </SignedLink>
                                  ) : (
                                    <p className="text-[10px] text-slate-500">None (optional)</p>
                                  )}
                                </div>
                              </div>
                              {(!customer.ic_file_path || !customer.licence_file_path) && (
                                <p className="text-[10px] text-amber-400 mt-1.5 flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" />
                                  Some documents are missing. Use &quot;Edit Customer Details&quot;
                                  to upload.
                                </p>
                              )}
                            </div>

                            <button
                              onClick={() => handleVerifyToggle(customer.id, customer.is_verified)}
                              disabled={verifyChanging === customer.id}
                              className={`flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                                customer.is_verified
                                  ? 'bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20'
                                  : 'bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20'
                              }`}
                            >
                              {verifyChanging === customer.id ? (
                                'Updating...'
                              ) : customer.is_verified ? (
                                <>
                                  <ShieldOff className="w-4 h-4" /> Revoke Verification
                                </>
                              ) : (
                                <>
                                  <FileCheck className="w-4 h-4" /> Verify Customer
                                </>
                              )}
                            </button>

                            {/* Reject Verification — only for pending (not verified, docs exist) */}
                            {!customer.is_verified &&
                              (customer.ic_file_path ||
                                customer.licence_file_path ||
                                customer.ic_number) &&
                              (showRejectConfirm === customer.id ? (
                                <div className="glass-card !p-3 border border-red-500/20 mt-2 space-y-2">
                                  <p className="text-xs text-red-400 font-medium">
                                    Reject verification? Customer must re-upload all documents.
                                  </p>
                                  <input
                                    type="text"
                                    placeholder="Reason (optional, e.g. blurry IC)"
                                    value={rejectReason}
                                    onChange={(e) => setRejectReason(e.target.value)}
                                    className="input-field !py-1.5 text-xs w-full"
                                  />
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => handleRejectVerification(customer.id)}
                                      disabled={rejectingId === customer.id}
                                      className="btn-primary text-xs !py-1.5 !px-3 flex-1 !bg-red-600 hover:!bg-red-700"
                                    >
                                      {rejectingId === customer.id
                                        ? 'Rejecting...'
                                        : 'Confirm Reject'}
                                    </button>
                                    <button
                                      onClick={() => {
                                        setShowRejectConfirm(null);
                                        setRejectReason('');
                                      }}
                                      className="btn-secondary text-xs !py-1.5 !px-3"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <button
                                  onClick={() => setShowRejectConfirm(customer.id)}
                                  className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all mt-2"
                                >
                                  <ShieldOff className="w-4 h-4" /> Reject & Re-submit
                                </button>
                              ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500 italic">
                            No documents submitted yet
                          </p>
                        )}

                        {/* Edit Details Button */}
                        {editingCustomer === customer.id ? (
                          <div className="mt-3 space-y-3 glass-card !p-3 border border-violet-500/20">
                            <div className="flex items-center justify-between">
                              <h5 className="text-xs font-semibold text-violet-300 uppercase">
                                Edit Details
                              </h5>
                              <button
                                onClick={() => {
                                  setEditingCustomer(null);
                                  setEditFiles({ ic: null, licence: null, gdl: null });
                                }}
                                className="text-slate-500 hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                              <input
                                type="text"
                                value={editForm.ic_number || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, ic_number: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="IC Number (e.g. 901234-14-5678)"
                              />
                              <input
                                type="text"
                                value={editForm.phone || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, phone: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="Phone (e.g. +60191234567)"
                              />
                              <input
                                type="text"
                                value={editForm.alt_phone || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, alt_phone: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="Alternative number or WhatsApp @username (optional)"
                              />
                              {(editForm.alt_phone || '').trim() && (
                                <label className="flex items-center gap-2 text-xs text-slate-400">
                                  <input
                                    type="checkbox"
                                    checked={!!editForm.alt_phone_preferred}
                                    onChange={(e) =>
                                      setEditForm((f) => ({
                                        ...f,
                                        alt_phone_preferred: e.target.checked,
                                      }))
                                    }
                                  />
                                  Message them on the alternative number (e.g. disappearing messages
                                  on the main one)
                                </label>
                              )}
                              <div>
                                <label className="text-[10px] text-slate-500 mb-1 block">
                                  Licence Expiry
                                </label>
                                <input
                                  type="date"
                                  value={editForm.licence_expiry || ''}
                                  onChange={(e) =>
                                    setEditForm((f) => ({ ...f, licence_expiry: e.target.value }))
                                  }
                                  className="input-field !py-1.5 text-xs"
                                />
                              </div>
                              <input
                                type="text"
                                value={editForm.address_line1 || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, address_line1: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="Address Line 1"
                              />
                              <input
                                type="text"
                                value={editForm.address_line2 || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, address_line2: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="Address Line 2 (optional)"
                              />
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  value={editForm.city || ''}
                                  onChange={(e) =>
                                    setEditForm((f) => ({ ...f, city: e.target.value }))
                                  }
                                  className="input-field !py-1.5 text-xs"
                                  placeholder="City"
                                />
                                <select
                                  value={editForm.state || ''}
                                  onChange={(e) =>
                                    setEditForm((f) => ({ ...f, state: e.target.value }))
                                  }
                                  className="input-field !py-1.5 text-xs"
                                >
                                  <option value="">State</option>
                                  {STATES.map((s) => (
                                    <option key={s} value={s}>
                                      {s}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <input
                                type="text"
                                value={editForm.postcode || ''}
                                onChange={(e) =>
                                  setEditForm((f) => ({ ...f, postcode: e.target.value }))
                                }
                                className="input-field !py-1.5 text-xs"
                                placeholder="Postcode"
                              />
                              <div>
                                <label className="text-[10px] text-slate-500 mb-1 block">
                                  GDL Expiry (optional; needed for commercial vehicles)
                                </label>
                                <input
                                  type="date"
                                  value={editForm.gdl_expiry || ''}
                                  onChange={(e) =>
                                    setEditForm((f) => ({ ...f, gdl_expiry: e.target.value }))
                                  }
                                  className="input-field !py-1.5 text-xs"
                                />
                              </div>
                            </div>

                            {/* Bank account (applied directly; the database logs every change) */}
                            <div>
                              <p className="text-[10px] text-slate-500 mb-1 flex items-center gap-1">
                                <Landmark className="w-3 h-3" /> Bank account (deposit refunds)
                              </p>
                              <BankDetailsFields
                                value={editForm}
                                onChange={setEditForm}
                                required={false}
                                disabled={savingEdit}
                                small
                              />
                            </div>

                            {/* Document uploads */}
                            <div className="space-y-2">
                              <div>
                                <label className="text-[10px] text-slate-500 mb-1 block">
                                  IC Image (auto-verified)
                                </label>
                                <label className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors overflow-hidden">
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={(e) =>
                                      setEditFiles((f) => ({ ...f, ic: e.target.files[0] }))
                                    }
                                  />
                                  <FileImage className="w-3.5 h-3.5 text-slate-400" />
                                  <span className="text-slate-300 truncate">
                                    {editFiles.ic?.name || 'Choose IC image...'}
                                  </span>
                                </label>
                              </div>
                              <div>
                                <label className="text-[10px] text-slate-500 mb-1 block">
                                  Licence Image (auto-verified)
                                </label>
                                <label className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors overflow-hidden">
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={(e) =>
                                      setEditFiles((f) => ({ ...f, licence: e.target.files[0] }))
                                    }
                                  />
                                  <FileImage className="w-3.5 h-3.5 text-slate-400" />
                                  <span className="text-slate-300 truncate">
                                    {editFiles.licence?.name || 'Choose licence image...'}
                                  </span>
                                </label>
                              </div>
                              <div>
                                <label className="text-[10px] text-slate-500 mb-1 block">
                                  GDL Image (with its expiry date above)
                                </label>
                                <label className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors overflow-hidden">
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={(e) =>
                                      setEditFiles((f) => ({ ...f, gdl: e.target.files[0] }))
                                    }
                                  />
                                  <FileImage className="w-3.5 h-3.5 text-slate-400" />
                                  <span className="text-slate-300 truncate">
                                    {editFiles.gdl?.name || 'Choose GDL image...'}
                                  </span>
                                </label>
                              </div>
                            </div>

                            <button
                              disabled={savingEdit}
                              onClick={async () => {
                                setSavingEdit(true);
                                console.log('[EditSave] Starting save...');
                                try {
                                  const SENSITIVE_FIELDS = [
                                    'ic_number',
                                    'address_line1',
                                    'address_line2',
                                    'city',
                                    'state',
                                    'postcode',
                                    'licence_expiry',
                                    'gdl_expiry',
                                  ];

                                  const directUpdates = {};
                                  const sensitiveChanges = {};

                                  // Categorize changes into sensitive vs non-sensitive
                                  if (editForm.phone && editForm.phone !== (customer.phone || ''))
                                    directUpdates.phone = editForm.phone;

                                  // Alternative number: admins only, no approval step
                                  const alt = tidyAltPhone(editForm.alt_phone);
                                  if (alt.error) throw new Error(alt.error);
                                  const altPreferred =
                                    !!alt.value && !!editForm.alt_phone_preferred;
                                  if (alt.value !== (customer.alt_phone || null))
                                    directUpdates.alt_phone = alt.value;
                                  if (altPreferred !== !!customer.alt_phone_preferred)
                                    directUpdates.alt_phone_preferred = altPreferred;

                                  // Bank details: not an identity check, so no approval step
                                  const bankNow = bankForSave(editForm);
                                  const bankBefore = bankForSave(bankFromProfile(customer));
                                  if (JSON.stringify(bankNow) !== JSON.stringify(bankBefore)) {
                                    const bankErr = bankDetailsError(editForm, { optional: true });
                                    if (bankErr) throw new Error(bankErr);
                                    Object.assign(directUpdates, bankNow);
                                  }

                                  SENSITIVE_FIELDS.forEach((field) => {
                                    if (
                                      editForm[field] !== undefined &&
                                      editForm[field] !== (customer[field] || '')
                                    ) {
                                      sensitiveChanges[field] = {
                                        old: customer[field] || null,
                                        // An emptied date is saved as no date
                                        new:
                                          field.endsWith('_expiry') && editForm[field] === ''
                                            ? null
                                            : editForm[field],
                                      };
                                    }
                                  });
                                  // A GDL is its expiry date and its photo together
                                  if (editFiles.gdl && !editForm.gdl_expiry) {
                                    throw new Error('Enter the GDL expiry date for the GDL image.');
                                  }
                                  if (
                                    sensitiveChanges.gdl_expiry?.new &&
                                    !editFiles.gdl &&
                                    !customer.gdl_file_path
                                  ) {
                                    throw new Error(
                                      'Upload the GDL image too: the customer has none on file.'
                                    );
                                  }
                                  console.log(
                                    '[EditSave] Direct updates:',
                                    Object.keys(directUpdates),
                                    'Sensitive:',
                                    Object.keys(sensitiveChanges)
                                  );

                                  // Upload files if provided
                                  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB for mobile camera photos

                                  if (editFiles.ic) {
                                    if (editFiles.ic.size > MAX_FILE_SIZE)
                                      throw new Error(
                                        `IC file too large (${(editFiles.ic.size / 1024 / 1024).toFixed(1)}MB). Max 10MB.`
                                      );
                                    console.log('[EditSave] Uploading IC...');
                                    const ext =
                                      editFiles.ic.name.split('.').pop()?.toLowerCase() || 'jpg';
                                    const path = `${customer.id}/ic_admin_${Date.now()}.${ext}`;

                                    const { error: upErr } = await uploadFileRobust(
                                      'customer-documents',
                                      path,
                                      editFiles.ic,
                                      toast
                                    );
                                    if (upErr)
                                      throw new Error(`IC upload failed: ${upErr.message}`);

                                    console.log('[EditSave] IC uploaded to:', path);
                                    sensitiveChanges.ic_file_path = {
                                      old: customer.ic_file_path || null,
                                      new: path,
                                    };
                                  }

                                  if (editFiles.licence) {
                                    if (editFiles.licence.size > MAX_FILE_SIZE)
                                      throw new Error(
                                        `Licence file too large (${(editFiles.licence.size / 1024 / 1024).toFixed(1)}MB). Max 10MB.`
                                      );
                                    console.log('[EditSave] Uploading licence...');
                                    const ext =
                                      editFiles.licence.name.split('.').pop()?.toLowerCase() ||
                                      'jpg';
                                    const path = `${customer.id}/licence_admin_${Date.now()}.${ext}`;

                                    const { error: upErr } = await uploadFileRobust(
                                      'customer-documents',
                                      path,
                                      editFiles.licence,
                                      toast
                                    );
                                    if (upErr)
                                      throw new Error(`Licence upload failed: ${upErr.message}`);

                                    console.log('[EditSave] Licence uploaded to:', path);
                                    sensitiveChanges.licence_file_path = {
                                      old: customer.licence_file_path || null,
                                      new: path,
                                    };
                                  }

                                  if (editFiles.gdl) {
                                    if (editFiles.gdl.size > MAX_FILE_SIZE)
                                      throw new Error(
                                        `GDL file too large (${(editFiles.gdl.size / 1024 / 1024).toFixed(1)}MB). Max 10MB.`
                                      );
                                    const ext =
                                      editFiles.gdl.name.split('.').pop()?.toLowerCase() || 'jpg';
                                    const path = `${customer.id}/gdl_admin_${Date.now()}.${ext}`;
                                    const { error: upErr } = await uploadFileRobust(
                                      'customer-documents',
                                      path,
                                      editFiles.gdl,
                                      toast
                                    );
                                    if (upErr)
                                      throw new Error(`GDL upload failed: ${upErr.message}`);
                                    sensitiveChanges.gdl_file_path = {
                                      old: customer.gdl_file_path || null,
                                      new: path,
                                    };
                                  }

                                  // Auto-verify if docs uploaded AND group is Super Group
                                  if ((editFiles.ic || editFiles.licence) && isSuperGroup) {
                                    directUpdates.is_verified = true;
                                    directUpdates.verified_at = new Date().toISOString();
                                    directUpdates.verified_by = user.id;
                                    console.log('[EditSave] Auto-verify (Super Group)');
                                  }

                                  if (
                                    Object.keys(directUpdates).length === 0 &&
                                    Object.keys(sensitiveChanges).length === 0
                                  ) {
                                    toast.error('No changes to save');
                                    setSavingEdit(false);
                                    return;
                                  }

                                  let messages = [];

                                  // Super Group bypasses approval for everything
                                  if (isSuperGroup) {
                                    console.log(
                                      '[EditSave] Super Group: applying all changes directly'
                                    );
                                    // Apply all changes directly
                                    const allUpdates = { ...directUpdates };
                                    Object.keys(sensitiveChanges).forEach((f) => {
                                      allUpdates[f] = sensitiveChanges[f].new;
                                    });
                                    console.log(
                                      '[EditSave] Updating profile with:',
                                      Object.keys(allUpdates)
                                    );
                                    const { error } = await supabase
                                      .from('bubatrent_booking_profiles')
                                      .update(allUpdates)
                                      .eq('id', customer.id);
                                    if (error) {
                                      console.error('[EditSave] Profile update failed:', error);
                                      throw error;
                                    }
                                    console.log('[EditSave] Profile updated successfully');
                                    messages.push('Changes applied directly (Super Group)');
                                  } else {
                                    // Apply non-sensitive directly
                                    if (Object.keys(directUpdates).length > 0) {
                                      console.log('[EditSave] Updating non-sensitive fields');
                                      const { error } = await supabase
                                        .from('bubatrent_booking_profiles')
                                        .update(directUpdates)
                                        .eq('id', customer.id);
                                      if (error) {
                                        console.error(
                                          '[EditSave] Non-sensitive update failed:',
                                          error
                                        );
                                        throw error;
                                      }
                                      messages.push(
                                        `${Object.keys(directUpdates).length} field(s) updated`
                                      );
                                    }

                                    // Create change request for sensitive fields
                                    if (Object.keys(sensitiveChanges).length > 0) {
                                      console.log(
                                        '[EditSave] Creating change request for sensitive fields, fleetId:',
                                        activeFleetId
                                      );
                                      const { error: crErr } = await supabase
                                        .from('bubatrent_booking_change_requests')
                                        .insert({
                                          fleet_group_id: activeFleetId,
                                          customer_id: customer.id,
                                          requested_by: user.id,
                                          changes: sensitiveChanges,
                                        });
                                      if (crErr) {
                                        console.error('[EditSave] Change request failed:', crErr);
                                        throw crErr;
                                      }
                                      console.log('[EditSave] Change request created');
                                      messages.push(
                                        `${Object.keys(sensitiveChanges).length} sensitive field(s) sent for Super Group approval`
                                      );
                                    }
                                  }

                                  // Audit log
                                  console.log('[EditSave] Creating audit log');
                                  await supabase.from('bubatrent_booking_audit_logs').insert({
                                    admin_id: user.id,
                                    action: isSuperGroup
                                      ? 'UPDATE_CUSTOMER'
                                      : 'REQUEST_CUSTOMER_CHANGE',
                                    resource_type: 'profile',
                                    resource_id: customer.id,
                                    details: {
                                      direct_fields: Object.keys(directUpdates),
                                      sensitive_fields: Object.keys(sensitiveChanges),
                                      is_super_group: isSuperGroup,
                                    },
                                  });

                                  console.log('[EditSave] Done!', messages);
                                  toast.success(messages.join(' • '));
                                  setEditingCustomer(null);
                                  setEditFiles({ ic: null, licence: null, gdl: null });
                                  refetch();
                                } catch (err) {
                                  console.error('[EditSave] Error caught:', err);
                                  toast.error(err.message || 'Save failed');
                                } finally {
                                  setSavingEdit(false);
                                }
                              }}
                              className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 border border-violet-500/30 transition-all"
                            >
                              {savingEdit ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                                </>
                              ) : (
                                <>
                                  <Edit3 className="w-4 h-4" /> Save Changes
                                </>
                              )}
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingCustomer(customer.id);
                              setEditForm({
                                ic_number: customer.ic_number || '',
                                phone: customer.phone || '',
                                alt_phone: customer.alt_phone || '',
                                alt_phone_preferred: !!customer.alt_phone_preferred,
                                licence_expiry: customer.licence_expiry || '',
                                address_line1: customer.address_line1 || '',
                                address_line2: customer.address_line2 || '',
                                city: customer.city || '',
                                state: customer.state || '',
                                postcode: customer.postcode || '',
                                gdl_expiry: customer.gdl_expiry || '',
                                ...bankFromProfile(customer),
                              });
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-sm font-medium bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10 transition-all mt-2"
                          >
                            <Edit3 className="w-4 h-4" /> Edit Customer Details
                          </button>
                        )}
                      </>

                      {/* Bank account for deposit refunds */}
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-4 flex items-center gap-1.5">
                        <Landmark className="w-3.5 h-3.5" /> Bank Account
                      </h4>
                      {hasBankDetails(customer) ? (
                        <div className="text-xs text-slate-400 space-y-1">
                          <p>
                            <span className="text-slate-500">Bank:</span> {customer.bank_name}
                          </p>
                          <p>
                            <span className="text-slate-500">Account:</span>{' '}
                            <span className="font-mono text-slate-200">
                              {customer.bank_account_number}
                            </span>
                          </p>
                          <p>
                            <span className="text-slate-500">Holder:</span>{' '}
                            {customer.bank_account_holder}
                          </p>
                          {customer.bank_details_updated_at && (
                            <p className="text-[10px] text-slate-600">
                              Updated {formatDate(customer.bank_details_updated_at)}
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-amber-400/80">
                          Not added. The customer adds it in their profile before booking online, or
                          add it with Edit Customer Details.
                        </p>
                      )}

                      {/* Deposit Credit */}
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-4">
                        Deposit Credit
                      </h4>
                      <div className="flex items-center gap-2 mb-2">
                        <Wallet className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-white font-semibold">
                          {formatMYR(customer.fleet_credit || 0)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {activeFleetId ? 'with this fleet' : 'with all fleets'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {/* Add Credit */}
                        <div className="glass-card !p-3 border border-green-500/20 space-y-2">
                          <h5 className="text-[10px] font-semibold text-green-300 uppercase">
                            Add Credit
                          </h5>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={expandedId === customer.id ? addCreditForm.amount || '' : ''}
                            onChange={(e) =>
                              setAddCreditForm((f) => ({ ...f, amount: e.target.value }))
                            }
                            className="input-field !py-1.5 text-xs"
                            placeholder="Amount (RM)"
                          />
                          <input
                            type="text"
                            value={expandedId === customer.id ? addCreditForm.reason || '' : ''}
                            onChange={(e) =>
                              setAddCreditForm((f) => ({ ...f, reason: e.target.value }))
                            }
                            className="input-field !py-1.5 text-xs"
                            placeholder="Reason (e.g. manual payment)"
                          />
                          <div>
                            <label className="text-[10px] text-slate-500 mb-1 block">
                              Transaction Date *
                            </label>
                            <input
                              type="date"
                              value={expandedId === customer.id ? addCreditForm.txDate || '' : ''}
                              onChange={(e) =>
                                setAddCreditForm((f) => ({ ...f, txDate: e.target.value }))
                              }
                              className="input-field !py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-500 mb-1 block">
                              Transfer Receipt (proof) *
                            </label>
                            <label className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors overflow-hidden">
                              <input
                                type="file"
                                accept="image/*,.pdf"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                onChange={(e) =>
                                  setAddCreditForm((f) => ({ ...f, receipt: e.target.files[0] }))
                                }
                              />
                              <FileImage className="w-3.5 h-3.5 text-slate-400" />
                              <span className="text-slate-300 truncate">
                                {addCreditForm.receipt?.name || 'Upload receipt...'}
                              </span>
                            </label>
                          </div>
                          <button
                            disabled={addingCredit === customer.id}
                            onClick={async () => {
                              const amt = Number(addCreditForm.amount);
                              if (!amt || amt <= 0) {
                                toast.error('Enter a valid amount');
                                return;
                              }
                              if (!addCreditForm.txDate) {
                                toast.error('Transaction date is required');
                                return;
                              }
                              if (!addCreditForm.receipt) {
                                toast.error('Transfer receipt is required as proof');
                                return;
                              }
                              setAddingCredit(customer.id);
                              try {
                                // Upload receipt
                                const ext = addCreditForm.receipt.name.split('.').pop();
                                const receiptPath = `${customer.id}/credit_receipt_${Date.now()}.${ext}`;
                                const { error: upErr } = await uploadFileRobust(
                                  'customer-documents',
                                  receiptPath,
                                  addCreditForm.receipt,
                                  toast
                                );
                                if (upErr) throw upErr;

                                // Balance and ledger change together on the server
                                const { error: creditErr } = await supabase.rpc(
                                  'bubatrent_admin_adjust_credit',
                                  {
                                    p_user_id: customer.id,
                                    p_amount: amt,
                                    p_description: addCreditForm.reason || 'Manual credit (admin)',
                                    p_fleet_group_id: activeFleetId,
                                  }
                                );
                                if (creditErr) throw creditErr;

                                // Audit log
                                await supabase.from('bubatrent_booking_audit_logs').insert({
                                  admin_id: user.id,
                                  action: 'ADD_CREDIT',
                                  resource_type: 'profile',
                                  resource_id: customer.id,
                                  details: {
                                    amount: amt,
                                    tx_date: addCreditForm.txDate,
                                    receipt_path: receiptPath,
                                  },
                                });

                                toast.success(`Added ${formatMYR(amt)} credit`);
                                setAddCreditForm({});
                                refetch();
                              } catch (err) {
                                toast.error(err.message);
                              } finally {
                                setAddingCredit(null);
                              }
                            }}
                            className="flex items-center gap-1 w-full px-3 py-2 rounded-xl text-xs font-medium bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/20 transition-all"
                          >
                            {addingCredit === customer.id ? 'Adding...' : '+ Add Credit'}
                          </button>
                        </div>

                        {/* Deduct Credit */}
                        <div className="glass-card !p-3 border border-red-500/20 space-y-2">
                          <h5 className="text-[10px] font-semibold text-red-300 uppercase">
                            Deduct Credit
                          </h5>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={expandedId === customer.id ? deductAmount || '' : ''}
                            onChange={(e) => setDeductAmount(e.target.value)}
                            className="input-field !py-1.5 text-xs"
                            placeholder="Amount to deduct"
                          />
                          <input
                            type="text"
                            value={expandedId === customer.id ? deductReason || '' : ''}
                            onChange={(e) => setDeductReason(e.target.value)}
                            className="input-field !py-1.5 text-xs"
                            placeholder="Reason (e.g. fine, damage)"
                          />
                          <button
                            onClick={async () => {
                              if (!deductAmount || Number(deductAmount) <= 0) {
                                toast.error('Enter a valid amount');
                                return;
                              }
                              setDeductingId(customer.id);
                              try {
                                // The server rejects the deduction if the live balance is too low
                                const { error: creditErr } = await supabase.rpc(
                                  'bubatrent_admin_adjust_credit',
                                  {
                                    p_user_id: customer.id,
                                    p_amount: -Number(deductAmount),
                                    p_description: deductReason || 'Admin deduction',
                                    p_fleet_group_id: activeFleetId,
                                  }
                                );
                                if (creditErr) throw creditErr;
                                toast.success(`Deducted ${formatMYR(deductAmount)}`);
                                setDeductAmount('');
                                setDeductReason('');
                                refetch();
                              } catch (err) {
                                toast.error(err.message);
                              } finally {
                                setDeductingId(null);
                              }
                            }}
                            disabled={deductingId === customer.id}
                            className="flex items-center gap-1 w-full px-3 py-2 rounded-xl text-xs font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/20 transition-all"
                          >
                            {deductingId === customer.id ? 'Deducting...' : 'Deduct Credit'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Booking history */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                        Booking History
                      </h4>
                      {bookingsLoading ? (
                        <LoadingSpinner />
                      ) : bookings.length === 0 ? (
                        <p className="text-sm text-slate-500 italic">No bookings yet</p>
                      ) : (
                        <div className="space-y-2">
                          {bookings.map((b) => (
                            <Link
                              key={b.id}
                              to={`/admin/bookings/${b.id}`}
                              title="Open booking"
                              className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-transparent hover:border-violet-500/20 transition-colors"
                            >
                              {b.bubatrent_booking_cars?.image_url && (
                                <img
                                  src={b.bubatrent_booking_cars.image_url}
                                  alt={b.bubatrent_booking_cars.name}
                                  className="w-12 h-8 rounded-lg object-cover shrink-0"
                                />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-white truncate">
                                  {b.bubatrent_booking_cars?.name || 'Unknown Car'}
                                </div>
                                <div className="text-xs text-slate-500 flex items-center gap-1">
                                  <CalendarDays className="w-3 h-3" />
                                  {formatDate(b.pickup_date)} → {formatDate(b.return_date)}
                                </div>
                                {b.status === 'RETURNED' && b.deposit_on_hold && (
                                  <div className="text-[11px] text-amber-400 mt-0.5">
                                    Deposit {formatMYR(b.deposit_amount)} on hold: settle it
                                  </div>
                                )}
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-sm font-medium text-white">
                                  {formatMYR(b.total_price)}
                                </div>
                                <BookingStatusBadge status={b.status} />
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
