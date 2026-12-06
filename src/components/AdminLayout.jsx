import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Car,
  CalendarDays,
  Users,
  ArrowLeft,
  DollarSign,
  Receipt,
  Building2,
  Shield,
  FileCheck,
  Eye,
  Users2,
  BookOpen,
  Upload,
  FileBadge,
  UserSearch,
  Store,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import FleetSelector from './FleetSelector';
import ViewAsSelector from './ViewAsSelector';
import { useFleet } from '../hooks/useFleet';
import { useAuth } from '../hooks/useAuth';
import { hasUnseenChanges } from '../utils/changelogSeen';

const navItems = [
  { to: '/admin/counter', label: 'Counter', icon: Store },
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/cars', label: 'Cars', icon: Car },
  { to: '/admin/car-documents', label: 'Car Documents', icon: FileBadge },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarDays },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/customer-history', label: 'Customer History', icon: UserSearch },
  { to: '/admin/sales', label: 'Sales', icon: DollarSign },
  { to: '/admin/expenses', label: 'Expenses', icon: Receipt },
  { to: '/admin/fleet', label: 'Fleet Settings', icon: Building2 },
  { to: '/admin/fleet/members', label: 'Members', icon: Users2 },
  { to: '/admin/upload-logs', label: 'Upload Logs', icon: Upload },
  { to: '/admin/manual', label: 'User Manual', icon: BookOpen },
  { to: '/admin/whats-new', label: "What's New", icon: Sparkles },
];

// Governance nav items — only visible to Super Group admins
const governanceItems = [
  { to: '/admin/groups', label: 'Groups', icon: Shield },
  { to: '/admin/change-requests', label: 'Change Requests', icon: FileCheck },
];

// The menu entry for this page: the exact path, else the closest parent (a booking's page → Bookings)
function currentItem(items, pathname) {
  const exact = items.find((i) => i.to === pathname);
  if (exact) return exact;
  return items
    .filter((i) => i.to !== '/admin' && pathname.startsWith(`${i.to}/`))
    .sort((a, b) => b.to.length - a.to.length)[0];
}

export default function AdminLayout({ children, title }) {
  const location = useLocation();
  const { isSuperGroup } = useFleet();
  const { isSuperAdmin, realIsSuperAdmin } = useAuth();
  const [showViewAs, setShowViewAs] = useState(false);
  // Phones: the menu folds into one bar showing this page; tap it to see every page
  const [menuOpen, setMenuOpen] = useState(false);

  const allItems =
    isSuperAdmin && isSuperGroup
      ? [...navItems, ...governanceItems]
      : [...navItems, { to: '/admin/change-requests', label: 'My Requests', icon: FileCheck }];
  const current = currentItem(allItems, location.pathname);
  const CurrentIcon = current?.icon || LayoutDashboard;
  const unseen = hasUnseenChanges();

  const viewAsButton = realIsSuperAdmin && (
    <button
      onClick={() => setShowViewAs(true)}
      className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-amber-400 hover:bg-amber-500/10 transition-all"
    >
      <Eye className="w-4 h-4" />
      View As...
    </button>
  );

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back to site */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition-colors mb-4 lg:mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to site
        </Link>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
          {/* Phone and tablet menu: one bar, opens into a grid */}
          <div className="lg:hidden glass-card !p-3">
            <div className="flex items-center gap-2">
              <div className="min-w-0 shrink">
                <FleetSelector />
              </div>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                className="ml-auto flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium bg-violet-500/15 text-violet-300 border border-violet-500/20 min-w-0"
              >
                <CurrentIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">{current?.label || 'Menu'}</span>
                {unseen && current?.to !== '/admin/whats-new' && (
                  <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                )}
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
            {menuOpen && (
              <nav className="grid grid-cols-2 gap-1 mt-3 pt-3 border-t border-white/5">
                {allItems.map(({ to, label, icon: Icon }) => {
                  const active = current?.to === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${
                        active
                          ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                      {to === '/admin/whats-new' && !active && unseen && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                      )}
                    </Link>
                  );
                })}
                {viewAsButton && <div className="col-span-2">{viewAsButton}</div>}
              </nav>
            )}
          </div>

          {/* Desktop sidebar */}
          <aside className="hidden lg:block lg:w-56 shrink-0">
            <div className="glass-card !p-3 lg:sticky lg:top-24">
              <div className="px-1 py-2 mb-2">
                <FleetSelector />
              </div>
              <nav className="space-y-1">
                {allItems.map(({ to, label, icon: Icon }) => {
                  const active = current?.to === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        active
                          ? 'bg-violet-500/15 text-violet-300 border border-violet-500/20'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {label}
                      {/* Something new since this browser last opened What's New */}
                      {to === '/admin/whats-new' && !active && unseen && (
                        <span className="ml-auto w-2 h-2 rounded-full bg-violet-400" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Governance separator for super group */}
              {isSuperAdmin && isSuperGroup && (
                <div className="mt-3 pt-3 border-t border-white/5">
                  <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1">
                    Governance
                  </p>
                </div>
              )}

              {/* View As — only for REAL super admin (not viewAs-overridden) */}
              {viewAsButton && (
                <div className="mt-3 pt-3 border-t border-white/5">{viewAsButton}</div>
              )}
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {title && <h1 className="section-title mb-6">{title}</h1>}
            {children}
          </main>
        </div>
      </div>

      {/* View As Modal */}
      <ViewAsSelector isOpen={showViewAs} onClose={() => setShowViewAs(false)} />
    </div>
  );
}
