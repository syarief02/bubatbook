import AdminLayout from '../../components/AdminLayout';
import {
  AlertTriangle,
  BookOpen,
  Building2,
  CalendarDays,
  Car,
  ClipboardList,
  DollarSign,
  FileSignature,
  HelpCircle,
  History,
  Info,
  LayoutDashboard,
  ListChecks,
  Receipt,
  Shield,
  Smartphone,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';

// The admin handbook. Keep it in step with the pages it describes: button
// names are written exactly as they appear in the admin panel.

const SECTIONS = [
  { id: 'start', title: 'Getting started' },
  { id: 'daily', title: 'Your daily routine' },
  { id: 'dashboard', title: 'Dashboard' },
  { id: 'cars', title: 'Cars & car documents' },
  { id: 'customers', title: 'Customers & verification' },
  { id: 'walk-in', title: 'Walk-in (counter) customers' },
  { id: 'bookings', title: 'Bookings: from hold to return' },
  { id: 'counter-booking', title: 'Book for Customer' },
  { id: 'credit', title: 'Deposits & customer credit' },
  { id: 'documents', title: 'Agreements, receipts & invoices' },
  { id: 'sales', title: 'Sales' },
  { id: 'expenses', title: 'Expenses & claims' },
  { id: 'fleet', title: 'Fleet Settings & Members' },
  { id: 'governance', title: 'Super Group tools' },
  { id: 'logs', title: 'Audit log & Upload Logs' },
  { id: 'customer-view', title: 'What customers see' },
  { id: 'help', title: 'Troubleshooting' },
];

// Tailwind only keeps class names it can see whole, so colours are listed here
const NOTE_STYLES = {
  info: {
    box: 'bg-violet-500/10 border-violet-500/20',
    icon: 'text-violet-300',
    title: 'text-violet-200',
  },
  warn: {
    box: 'bg-amber-500/10 border-amber-500/20',
    icon: 'text-amber-400',
    title: 'text-amber-300',
  },
  danger: { box: 'bg-red-500/10 border-red-500/20', icon: 'text-red-400', title: 'text-red-300' },
};

function Section({ id, icon: Icon, iconClass, number, title, children }) {
  return (
    <section id={id} className="glass-card scroll-mt-24">
      <div className="flex items-center gap-3 mb-4 text-white font-semibold text-lg border-b border-white/10 pb-3">
        <Icon className={`w-5 h-5 ${iconClass}`} />
        <h3>
          {number}. {title}
        </h3>
      </div>
      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">{children}</div>
    </section>
  );
}

function Sub({ children }) {
  return <h4 className="text-white font-semibold pt-2">{children}</h4>;
}

/** A button, tab or field name exactly as it appears on screen. */
function B({ children }) {
  return <span className="text-white font-medium">{children}</span>;
}

function Steps({ children }) {
  return <ol className="list-decimal pl-5 space-y-1.5">{children}</ol>;
}

function Bullets({ children }) {
  return <ul className="list-disc pl-5 space-y-1.5">{children}</ul>;
}

function Note({ tone = 'info', title, children }) {
  const s = NOTE_STYLES[tone];
  const Icon = tone === 'info' ? Info : AlertTriangle;
  return (
    <div className={`border p-3 rounded-xl flex gap-3 ${s.box}`}>
      <Icon className={`w-5 h-5 shrink-0 ${s.icon}`} />
      <div className="text-xs text-slate-200 space-y-1">
        {title && <strong className={`block ${s.title}`}>{title}</strong>}
        {children}
      </div>
    </div>
  );
}

const STATUSES = [
  {
    name: 'HOLD',
    color: 'text-yellow-400',
    meaning:
      'The customer is at checkout. The car is held for them for 24 hours (or until the pick-up day ends, if that is sooner) while they sign the rental agreement and pay the deposit. They can leave and carry on from My Bookings, for example while waiting for your bank details on WhatsApp.',
    next: 'The customer signs the agreement, then pays the deposit. Expires by itself if no deposit is submitted in time; press Cancel in Bookings to free the car sooner.',
  },
  {
    name: 'DEPOSIT_PAID',
    color: 'text-orange-400',
    meaning:
      'The customer uploaded a deposit receipt (or their credit covered the deposit), or you made a counter booking that still needs its deposit checked. The car is reserved.',
    next: 'You check the receipt and press ✓ Verify (online bookings: within 48 hours), or ✓ Mark Deposit Received for cash, then Confirm.',
  },
  {
    name: 'CONFIRMED',
    color: 'text-green-400',
    meaning: 'Deposit verified. The booking is secured.',
    next: 'Customer pays the full rental; you verify it. Online customers signed the agreement at checkout; counter customers sign with Sign at Counter.',
  },
  {
    name: 'PICKUP',
    color: 'text-emerald-400',
    meaning: 'The customer has the car.',
    next: 'Mark Returned when the car comes back.',
  },
  {
    name: 'RETURNED',
    color: 'text-slate-300',
    meaning:
      "Rental finished. The deposit has gone to the customer's credit less any charges, or is on hold. Without a customer account it is refunded by hand (Counter → Deposit refunded).",
    next: 'Settle a held deposit; collect anything the customer owes (section 7.6).',
  },
  {
    name: 'CANCELLED',
    color: 'text-red-400',
    meaning: 'Cancelled by the customer (only while HOLD or DEPOSIT_PAID) or by an admin.',
    next: 'Credit is returned automatically where due (section 7.7).',
  },
  {
    name: 'EXPIRED',
    color: 'text-slate-400',
    meaning: 'The hold timed out, or an online deposit was not verified within 48 hours.',
    next: 'Can be reactivated if the dates are still free (section 7.8).',
  },
];

export default function UserManual() {
  return (
    <AdminLayout title="User Manual">
      <div className="space-y-8 max-w-4xl">
        {/* Welcome */}
        <div className="glass-card bg-gradient-to-br from-violet-500/10 to-indigo-600/10 border-violet-500/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Rent2Go Admin Handbook</h2>
              <p className="text-sm text-slate-400">
                How to run cars, customers, bookings and money in the admin panel.
              </p>
            </div>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            Start with <B>Your daily routine</B> if you are new. Button names in <B>white</B> are
            written exactly as they appear on screen. Rules marked <em>enforced</em> are checked by
            the system itself: if a step is missing, the button shows a message instead of going
            ahead.
          </p>
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
            {SECTIONS.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-violet-300 hover:text-white transition-colors"
              >
                {i + 1}. {s.title}
              </a>
            ))}
          </nav>
        </div>

        {/* 1. Getting started */}
        <Section
          id="start"
          number={1}
          icon={Shield}
          iconClass="text-violet-400"
          title="Getting started"
        >
          <p>
            Sign in on rent2go.my with your admin account and click <B>Admin</B> in the top bar.{' '}
            <B>Back to site</B> (top left) returns to the customer website.
          </p>
          <p>
            On a computer the menu is down the left side. On a phone it is a single bar at the top:
            the fleet on the left and the page you are on on the right. Tap the page name to open
            every page in a grid, then tap one to go there; the grid closes by itself. A dot on the
            bar means What&apos;s New has something you haven&apos;t seen.
          </p>
          <Sub>What&apos;s New</Sub>
          <p>
            <B>What&apos;s New</B> (bottom of the menu) lists every update to the website, newest
            first: new pages and buttons, changed rules, new prices and photos. Each entry says what
            changed, and most open the page they are about. A dot next to <B>What&apos;s New</B> in
            the menu means there is something you haven&apos;t seen yet; it goes once you open the
            page (it is remembered per browser, so a new phone shows it again). This manual explains
            how things work; What&apos;s New tells you what changed.
          </p>
          <Sub>Visitor statistics</Sub>
          <p>
            How many people visit rent2go.my, which pages and cars they look at, where they come
            from (Facebook, WhatsApp, Google) and their country and device are counted by Vercel Web
            Analytics, in the Vercel dashboard (project <B>bubatbook</B> → <B>Analytics</B>; the
            site owner&apos;s Vercel account). It uses no cookies and does not identify anyone;
            admin pages are not counted, and only the page address is kept (never dates, emails or
            codes after it). Use it to see whether an ad or a WhatsApp post brings visitors: add a
            campaign tag to the link you share, e.g.
            rent2go.my/?utm_source=facebook&amp;utm_campaign=video, and the visits show under{' '}
            <B>UTM Parameters</B>.
          </p>
          <Sub>Who can do what</Sub>
          <Bullets>
            <li>
              <B>Customer</B>: books cars, uploads receipts, signs agreements. Sees only their own
              bookings.
            </li>
            <li>
              <B>Admin</B>: manages cars, bookings, customers, expenses and credit for their
              fleet(s).
            </li>
            <li>
              <B>Super Admin</B>: everything an admin does, in every fleet, plus changing
              people&apos;s roles. A super admin in the Super Group also approves new fleets and
              change requests, and can use <B>View As...</B>.
            </li>
          </Bullets>
          <Sub>Fleets</Sub>
          <p>
            Every car, booking, payment and expense belongs to a fleet (a rental company). If you
            belong to more than one fleet, pick one with the selector at the top of the sidebar; the
            pages then show that fleet&apos;s data. Super admins see every fleet in the selector.
            New cars and counter bookings go into the selected fleet.
          </p>
          <Bullets>
            <li>
              <B>Shared</B> between fleets: customers (details, IC and licence, verification) and
              their rental history with other fleets (dates, car, return, charges; no amounts), in
              Customer History. For a car that moved to your fleet, the documents its old fleet
              recorded (type, dates, issuer and the files; not the cost or notes), in Car Documents.
            </li>
            <li>
              <B>Your fleet only</B>: its bookings and amounts, payments and receipts, sales,
              expenses, car documents&apos; cost and receipts, booking records, and the audit log
              entries about them. What a customer owes your fleet, or your fleet owes them
              (deposits, credit), is yours alone: another fleet can&apos;t see it, use it or settle
              it (section 9).
            </li>
          </Bullets>
          <p>A fleet&apos;s status decides what its admins can do:</p>
          <Bullets>
            <li>
              <B>Pending Verification</B>: a new fleet waiting for the Super Group. You can set it
              up, but customer verification data and sensitive actions are restricted.
            </li>
            <li>
              <B>Verified</B>: full access.
            </li>
            <li>
              <B>Rejected</B>: the Super Group declined it; the reason is shown at the top of the
              admin pages.
            </li>
            <li>
              <B>Suspended</B>: all changes and sensitive data are blocked until the Super Group
              lifts the suspension.
            </li>
          </Bullets>
        </Section>

        {/* 2. Daily routine */}
        <Section
          id="daily"
          number={2}
          icon={ListChecks}
          iconClass="text-green-400"
          title="Your daily routine"
        >
          <Sub>The Counter (quickest way to record a rental)</Sub>
          <p>
            <B>Counter</B> (top of the menu, or <B>Open the Counter</B> on the Dashboard) shows
            every car as a tile: available, on rent (with who has it and until when), booked, or
            hidden. Tap a car and choose what is happening:
          </p>
          <Bullets>
            <li>
              <B>New booking</B>: starts later. Needs a verified customer account, like an online
              booking.
            </li>
            <li>
              <B>On rent now</B>: the customer already has the car, e.g. a deal agreed on WhatsApp.
            </li>
            <li>
              <B>Past rental</B>: already back. Say what was paid and what happened to the deposit
              (refunded, kept as credit, or still held).
            </li>
          </Bullets>
          <p>
            Then the customer (search, or <B>New</B> with just a name and phone: no account needed),
            the dates (or tap 1 day, 3 days, 1 week…), the rent (the car&apos;s price, or what you
            agreed), and the money received: rent (all, part or not yet), deposit, cash or transfer,
            and the receipts if you have them (the rent receipt and the deposit receipt each have
            their own upload). WhatsApp chat screenshots can go with it as proof. <B>Save</B>{' '}
            records the booking and its payments, so it shows in Bookings, Sales and Customer
            History. Dates that clash with another rental of the car are refused.
          </p>
          <p>
            <B>Deposit paid at pick-up:</B> when the customer will pay the deposit with the rent on
            pick-up day, choose <B>At pick-up</B> under <B>Deposit paid</B> (on a rental already out
            it says <B>Not paid yet</B>). The booking saves without it, and the car&apos;s tile
            shows <B>Deposit … not paid</B> until it is in. When the customer pays, tap the car,
            open the rental and press <B>Deposit … received</B>: choose cash or transfer, the date,
            and add the deposit receipt. A past rental always records its deposit as received (enter
            RM0 if none was taken).
          </p>
          <p>
            Tap a car that is out for its rental: <B>Add payment</B> when more rent comes in,{' '}
            <B>Mark returned</B> when it comes back, and extend, end early or change the price. For
            a customer without an account, press <B>Deposit refunded</B> once you have paid the
            deposit back. The customer&apos;s phone number there opens WhatsApp; the phone icon next
            to it calls them. The chips at the top list what needs settling: overdue returns, rent
            owed, deposits to collect, deposits to refund and deposits on hold. The search box at
            the top finds a car by its plate or name, or by the customer who has it now.
          </p>
          <Sub>Keeping a car for yourself</Sub>
          <p>
            To keep a car off the website for some days (you or a partner using it, a trip, a
            viewing), record it as a booking so nobody can book those dates online:
          </p>
          <Steps>
            <li>
              Tap the car on the <B>Counter</B> and choose <B>New booking</B> (or <B>On rent now</B>{' '}
              if it has already gone out).
            </li>
            <li>
              Under <B>Customer</B>, search for your own account (it is verified). Pick the dates,
              type <B>0</B> in <B>Rent</B> and <B>0</B> for the deposit under <B>Money received</B>.
            </li>
            <li>
              In <B>Proof and notes</B>, write who has the car, why, and where it was agreed (e.g.
              &quot;Owner&apos;s own use, family trip, agreed on WhatsApp 21 Nov&quot;), then{' '}
              <B>Save</B>.
            </li>
          </Steps>
          <p>
            The car page then greys out those days, and online checkout, the Counter and{' '}
            <B>Book for Customer</B> refuse them. At RM0 it adds nothing to Sales and gives no
            credit back when cancelled or deleted. Plans change: when the dates move, use{' '}
            <B>Edit Dates &amp; Times</B> on the booking (7.9), and <B>Cancel</B> it if the trip is
            off so the days open again. To take a car off the website with no end date (sold, long
            repair), set <B>Available</B> to No in Cars instead (section 4).
          </p>
          <Sub>Every day</Sub>
          <Steps>
            <li>
              If <B>What&apos;s New</B> in the menu has a dot, open it to see what changed since you
              last looked.
            </li>
            <li>
              Open the <B>Dashboard</B> and work through <B>Needs your attention</B>. Verify or
              reject each deposit receipt (section 7.1). <strong>Do this within 48 hours</strong>:
              an unverified deposit releases the booking automatically.
            </li>
            <li>
              Click <B>Customers to Verify</B> and check each customer&apos;s IC and licence
              (section 5).
            </li>
            <li>
              For today&apos;s pickups, open each booking and make sure the agreement is signed and
              the full payment is verified before handing over the keys (sections 7.3–7.5). If the
              customer is with you and hasn&apos;t signed, use <B>Sign at Counter</B>.
            </li>
            <li>
              For cars coming back, inspect them and press <B>Mark Returned</B>, entering any
              charges for late return, cleaning, fuel or damage. Settle deposits you put on hold
              once you have the repair quote (they stay in Needs your attention until you do), and
              record payments for anything owed (section 7.6). Refund credit by transfer to the
              customer&apos;s bank account, or keep it for their next booking.
            </li>
            <li>
              Submit expense claims for money you spent on the cars, and complete claims you have
              paid out (section 12).
            </li>
          </Steps>
        </Section>

        {/* 3. Dashboard */}
        <Section
          id="dashboard"
          number={3}
          icon={LayoutDashboard}
          iconClass="text-indigo-400"
          title="Dashboard"
        >
          <p>
            <B>Needs your attention</B>, at the top, appears whenever something is waiting for you.
            Each line opens the list to work through:
          </p>
          <Bullets>
            <li>deposit receipts to check (released after 48 hours if you don&apos;t);</li>
            <li>
              car documents (road tax, insurance, Puspakom, GPS) that have expired or expire within
              30 days, with the plate numbers (opens <B>Car Documents</B>, section 4);
            </li>
            <li>
              deposits on hold to settle: returned cars whose deposit you held until the damage cost
              is known (opens Bookings → <B>Completed</B> with <B>Deposit on hold</B>);
            </li>
            <li>
              credit your fleet owes customers: deposits that went back to their credit, to refund
              by transfer or keep for their next booking (opens Customers with <B>💰 Has Credit</B>
              );
            </li>
            <li>
              licence renewals to review (opens Customers with <B>🔄 Renewals</B>);
            </li>
            <li>customers to verify.</li>
          </Bullets>
          <p>Below it:</p>
          <Bullets>
            <li>
              <B>Total Bookings</B>: bookings that are holding, booked, out or returned (not
              cancelled or expired).
            </li>
            <li>
              <B>Active Bookings</B>: holds, deposit paid, confirmed and picked up.
            </li>
            <li>
              <B>Fleet Size</B>: number of cars.
            </li>
            <li>
              <B>Customers to Verify</B>: customers who sent their IC and licence and are waiting
              for you. Click it to open that list.
            </li>
            <li>
              <B>Deposits to Check</B>: deposit receipts waiting for you. Click it to open those
              bookings.
            </li>
            <li>
              <B>Registered Users</B>: customer accounts.
            </li>
          </Bullets>
          <p>
            <B>Rental Revenue</B> is the rent received and kept (less anything given back when a
            rental was shortened or made cheaper). It shows <B>This Month</B> first (rentals picked
            up this calendar month, as in Sales); press <B>This Year</B> or <B>Last Year</B> for
            that calendar year, or <B>All Time</B> for every rental. Deposits are <em>not</em>{' '}
            revenue: they belong to the customer and go back to their credit after the rental.{' '}
            <B>Deposits held now</B> shows how much deposit money you are holding for bookings that
            are still running or on hold. Below it: charges after rentals collected, and what
            customers still owe, for the same period.
          </p>
        </Section>

        {/* 4. Cars */}
        <Section
          id="cars"
          number={4}
          icon={Car}
          iconClass="text-blue-400"
          title="Cars & car documents"
        >
          <Sub>Adding or editing a car</Sub>
          <p>
            In <B>Cars</B>, click <B>Add Car</B> (or the edit button on a car) and fill in:
          </p>
          <Bullets>
            <li>
              <B>Car Name</B>, <B>Brand</B>, <B>Model</B> (required), <B>Year</B>, <B>Seats</B>,{' '}
              <B>Transmission</B>, <B>Fuel Type</B>.
            </li>
            <li>
              <B>Price/Day (MYR)</B> (required): the daily rate customers pay.
            </li>
            <li>
              <B>Long-term bookings</B>: the switch turns this car&apos;s discount for long rentals
              on or off, as on Trevo. When on, set the % off for 7 days or more and for 30 days or
              more; a blank box uses the fleet&apos;s discount (Fleet Settings, section 13). Next to
              each, the form shows what the customer pays a week or a month, and a day. When off,
              the car has no discount however long the rental. The car list shows each car&apos;s
              discounts under its price.
            </li>
            <li>
              <B>Long rentals</B>: choose <B>Discounts</B> (above) or <B>Packages</B>. With
              packages, add a row for each length and its price, e.g. 3 days RM500, 7 days RM1,000,
              30 days RM2,700 (Bocah Trading&apos;s rates); the 1-day price is Price/Day. Other
              lengths are priced pro rata from the package before, never more than the next one, and
              the discounts don&apos;t apply. <B>Longest rental</B> stops bookings over that many
              days (blank = no limit), and <B>Fixed deposit</B> replaces the 30% deposit (blank =
              30%, min RM100). The form shows what customers pay for 1 day to 1 month. The car page,
              checkout and the Counter use the same prices; bookings already made keep theirs.
            </li>
            <li>
              <B>Available</B>: set to <B>No</B> to hide the car from the website and stop new
              bookings (the car shows as Unavailable in the list). Existing bookings are not
              affected.
            </li>
            <li>
              <B>Commercial vehicle (GDL required)</B>: <B>Yes</B> for panel vans and other goods
              vehicles (they show a GDL tag in the list). Customers then need a GDL valid until the
              return date to book online (section 5, GDL and commercial vehicles).
            </li>
            <li>
              <B>Image URL</B>: a link to the car&apos;s photo. The home page lists the cars with
              the best photos first (Vellfire, Veloz, Alza, Ranger, Bezza, then the vans); a car you
              add goes after those, newest first. To move a car up, ask for it to be added to the
              website&apos;s photo order. The photo gallery on a car page (several photos to swipe)
              is added by the developer from the owner&apos;s Drive folder (&quot;gambar
              kenderaan&quot;, one folder per plate); the photos are resized and their location data
              removed first. Send new photos the same way.
            </li>
            <li>
              <B>Plate Number</B>: printed on the rental agreement and invoice. It is also the car
              page&apos;s address, without spaces: VJC 5290 is rent2go.my/cars/vjc5290, the link to
              share with customers. Older links with a long code still open the page.
            </li>
            <li>
              <B>WhatsApp contact</B>: the admin or staff member customers WhatsApp about this car,
              from the car page, checkout and their booking page. A car you add is yours unless you
              pick someone else. Each person saves their own number in Fleet Settings; until they
              do, or if you choose <B>Fleet number</B>, customers get the fleet&apos;s WhatsApp
              number. The car list shows each car&apos;s contact. The invoice and receipt print this
              number too. Each car has one contact: to have a second person answer, they need their
              own Rent2Go account in the fleet, then pick them on the cars they look after. Bocah
              Trading&apos;s vehicles from its Drive (added 19 Nov 2026) use the fleet number.
            </li>
            <li>
              <B>Features</B>: separated by commas, e.g. &quot;Bluetooth, Rear Camera&quot;. Put the
              vehicle type first, and for a van its cargo size, the way customers ask for it:
              &quot;7ft panel van&quot; (NV200, Gran Max), &quot;7 seater MPV&quot;,
              &quot;Pick-up&quot;. The first feature is also shown on the car&apos;s photo in the
              car list on the home page. Vans list their cargo size second (since 23 Nov 2026):
              NV200 &quot;Cargo 204 × 150 × 136 cm (L × W × H)&quot;, from Nissan Malaysia&apos;s
              NV200 brochure (a little narrower between the rear wheel arches); Gran Max &quot;Cargo
              approx. 204 × 158 × 118 cm (L × W × H)&quot;, from published Gran Max blind van
              figures (no official Malaysian figure found). Add the same line to a new van.
            </li>
          </Bullets>
          <Sub>How prices are worked out</Sub>
          <Bullets>
            <li>
              Rental total = number of days × Price/Day, less the car&apos;s long-rental discount
              for 7 days or more or for 30 days or more: the car&apos;s own (its{' '}
              <B>Long-term bookings</B>), else its fleet&apos;s (Fleet Settings, section 13; BuBat
              Resources 10% and 40%, Bocah Trading 20% and 25%). Since 18 Nov 2026 every vehicle has
              its own discounts (below), so the fleet&apos;s are used only for a car added with
              blank boxes. A car with long-term bookings off has no discount. Because of the bigger
              discount, 30 days can cost less than 29: at RM140/day with 10% and 40%, 29 days are
              RM3,654 and 30 days RM2,520.
            </li>
            <li>
              Each vehicle&apos;s settings now (21 Nov 2026): Alza 20% and 50%, Veloz 20% and 45%,
              Vellfire 20% and 55%, Ranger 15% and 60%, panel vans 25% and 53.5%. Bocah
              Trading&apos;s NV200s, Gran Max WXM 2302 and VNH 3681, and the Bezza use{' '}
              <B>Packages</B> instead (above), so their discounts don&apos;t apply.
            </li>
            <li>
              Deposit = 30% of the rental total, rounded up to the ringgit, at least RM100. The
              car&apos;s <B>Deposit</B> field is not used.
            </li>
            <li>
              The price is fixed when the booking is made. Changing a car&apos;s price or the
              discounts later does not change existing bookings. To change one booking&apos;s price,
              use <B>Change price</B> (7.14).
            </li>
            <li>Customers can book from today up to 6 months ahead.</li>
          </Bullets>
          <Sub>Road tax, insurance, Puspakom &amp; GPS</Sub>
          <p>
            <B>Car Documents</B> shows, for each car, the date its road tax, insurance, Puspakom and
            GPS subscription are valid until. Green is valid, amber expires within 30 days, red has
            expired. <B>View file</B> under a date opens that document&apos;s receipt or certificate
            (<B>File 1</B>, <B>File 2</B>… when it has several). Each renewal is kept, so{' '}
            <B>History</B> lists every one with its receipt.
          </p>
          <Steps>
            <li>
              After renewing, click <B>Record renewal</B> under that document (or{' '}
              <B>Add document</B> for a car with nothing on record yet).
            </li>
            <li>
              Enter <B>Valid until</B> (required). <B>Valid from</B> is filled in as the day after
              the last one ended; change it if needed. <B>Cost (RM)</B>, <B>Paid to</B> and the{' '}
              <B>Receipt or policy number</B> are optional.
            </li>
            <li>
              Add the receipt or certificate (photos or a PDF). This is required: it is the record
              that the car was covered.
            </li>
            <li>
              Press <B>Record Renewal</B>. The newest expiry date of each document is the one that
              counts.
            </li>
          </Steps>
          <p>
            The Dashboard&apos;s <B>Needs your attention</B> lists documents that have expired or
            expire within 30 days, and the car shows a red or amber label in <B>Cars</B>. A car
            whose document has expired but is still on the website is marked{' '}
            <B>Still on the website</B>; <B>Hide from website</B> sets its <B>Available</B> to No.
            Only documents you have recorded are checked: a car that doesn&apos;t need Puspakom is
            never flagged for it.
          </p>
          <p>
            Entered one by mistake? Open <B>History</B>, click <B>Remove</B> on it and give a
            reason. The audit log keeps what it said.
          </p>
          <p>
            <B>Customers see them too, while they rent the car.</B> In My Bookings, a booking that
            is Picked Up (or Confirmed, from its pick-up day to its return day) shows{' '}
            <B>Car documents</B>: the car&apos;s road tax, insurance and Puspakom with the date each
            is valid until, the insurer&apos;s name, and the files you recorded to open, e.g. at a
            roadblock or after an accident. They see only the one of each type that counts today,
            not older renewals, GPS, the cost, the receipt number or the agent. The files are shown
            as you uploaded them, so whatever is on them (your name, IC number and address on a
            policy, or the price on a receipt) is what the customer sees. Once the car is returned,
            they disappear from the customer&apos;s page and the files no longer open.
          </p>
          <p>
            Documents belong to the car&apos;s fleet. When a car moves to another fleet, its
            documents (and their expiry alerts) go with it; its past bookings, payments and expenses
            stay with the fleet they belong to. A move can also start fresh from a date: then
            documents and expenses from before that date stay with the old fleet too, and the
            car&apos;s History shows each fleet only its own part. There is no button for a move:
            ask the developer, naming the car, the new fleet and whether its records move with it or
            it starts fresh from a date.
          </p>
          <p>
            The new fleet still sees those documents in <B>Car Documents</B> and on the car&apos;s
            vehicle history, so it knows whether the car is covered before renting it out, and gets
            their expiry alerts. In <B>History</B> they say <B>recorded by</B> the old fleet, with
            their files (receipt, certificate, cover note or road tax disc) to open; their cost
            stays with that fleet, and only it can remove them.
          </p>
          <Sub>Vehicle history</Sub>
          <p>
            Click the history button on a car in <B>Cars</B> (or the car&apos;s name in{' '}
            <B>Car Documents</B>) to see everything about it for a year (pick the year at the top,
            or <B>All years</B>), month by month: each rental with the customer, days, rent and
            whether it is paid (click one to open the booking), with links to the customer&apos;s
            payment receipts under it (deposit, rent and charge payments), each expense with its
            receipt, and each document renewal. The top shows the year&apos;s rentals and days, rent
            received, rent still due, expenses and profit, counted the same way as <B>Sales</B>{' '}
            (rentals in the month they start, expenses by their date).
          </p>
          <p>
            Expenses include the car loan instalments, running costs and repairs entered in{' '}
            <B>Expenses</B>, so the profit is what the car made for the business.
          </p>
          <p>
            Rentals and expenses from before the website, back to January 2025, are being added from
            the van sewa workbook and the Telegram group, one car at a time. Each one&apos;s note
            says where it came from and links to the Telegram post, with its receipts, payment slips
            and chat proof attached. A monthly renewal is one booking per month, and a van exchange
            is a car change on the booking. A renter whose name was never written down shows as
            &quot;&lt;plate&gt; renter … (name not recorded)&quot;. A deposit from before May 2026
            with no refund in Telegram is shown as returned, with a note saying so.
          </p>
          <p>
            A runner, Grab or repair that the renter paid for is a charge on the booking and the
            same amount as the car&apos;s expense, so the two cancel out in the profit. A booking
            that was cancelled with its deposit kept shows as a rental with RM0 rent and the deposit
            as a charge. Receipts that print an IC number or a home address are uploaded with that
            part blanked out.
          </p>
          <p>
            A rent settled against the partner&apos;s share is a payment with the method{' '}
            <B>settlement</B>, and the booking&apos;s note says which month&apos;s settlement
            covered it. An expense whose title starts with <B>DUPLICATE – delete</B> was recorded
            twice by the import: its note names the original, and it should be deleted in{' '}
            <B>Expenses</B>.
          </p>
          <Note tone="warn" title="Deleting a car">
            A car that has bookings or documents on record cannot be deleted. Set <B>Available</B>{' '}
            to No instead.
          </Note>
        </Section>

        {/* 5. Customers */}
        <Section
          id="customers"
          number={5}
          icon={Users}
          iconClass="text-indigo-400"
          title="Customers & verification"
        >
          <Sub>Customer History</Sub>
          <p>
            <B>Customer History</B> lists everyone who has rented, including people with no account
            on the website (rentals arranged on WhatsApp). Rentals with the same phone number count
            as one customer, so someone&apos;s earlier WhatsApp rentals join their later online
            ones. Each customer shows their rentals, days, total rent, what they still owe and the
            cars they used; click one to see every booking, with links to its payment receipts, and
            open it. The opened customer shows their phone number: tap it to WhatsApp them. A
            car&apos;s History does the same under each rental. Search by name, phone or plate, and
            sort by latest rental, most rentals, most rent or most owed. <B>Bookings</B> can also be
            searched by phone number.
          </p>
          <p>
            Customers are shared between fleets, so the list also shows their rentals with other
            fleets (marked <B>Rented with …</B>): the dates, car, whether it was returned and any
            charges (late return, damage…), but no amounts. Amounts, payments and expenses are only
            ever your own fleet&apos;s.
          </p>
          <Sub>What a customer does before they can book</Sub>
          <Steps>
            <li>Signs up with Google or email and password.</li>
            <li>
              <B>Complete Profile</B>: enters a Malaysian mobile number.
            </li>
            <li>
              <B>Verify Account</B>: enters their IC number and licence expiry date, uploads photos
              of their IC (MyKad) and driving licence, and gives their address and bank account
              (bank, account number, holder name; deposits are refunded there). Their GDL (expiry
              date and photo) is optional: it&apos;s needed only for commercial vehicles (below).
              They then see &quot;Verification Pending&quot;, with a{' '}
              <B>WhatsApp us to verify faster</B> button: it opens WhatsApp to 019-496 1568 with a
              message giving their name, phone and email, so you can find them in Customers and
              verify them. A verified customer who sends a new licence, GDL or IC sees the same
              button on &quot;Update Under Review&quot;.
            </li>
            <li>
              After you verify them they can book. An expired licence stops new bookings until they
              renew it and you approve the renewal (below). Customers verified before bank details
              were asked for add them once on their profile; checkout sends them there before their
              next booking.
            </li>
          </Steps>
          <Sub>English or Bahasa Melayu</Sub>
          <Bullets>
            <li>
              Customers switch the site between English and Bahasa Melayu with the <B>EN | BM</B>{' '}
              button at the top (next to the menu on a phone). The choice is remembered on that
              phone or computer; on a first visit the site follows the phone&apos;s language.
            </li>
            <li>
              In BM, the car pages, prices and packages, sign-in, booking, checkout, payment
              details, My Bookings, Profile and Verify Account are in Malay, and dates use Malay
              month names (e.g. 10 Dis 2026). The WhatsApp button then writes &quot;saya ingin
              bertanya tentang…&quot; with the car&apos;s name, plate and link. The terms and the
              rental agreement were already in both languages.
            </li>
            <li>
              Admin pages, the printable receipt and the invoice stay in English. If a Malay word
              reads oddly, send the better wording on WhatsApp: all the Malay text is kept in one
              list, so it is a one-line fix.
            </li>
          </Bullets>
          <Sub>Finding customers</Sub>
          <p>
            <B>Customers</B> has a search box (name, email or phone), a role filter and status
            filters: <B>✅ Verified</B>, <B>❌ Not Verified</B> (nothing sent yet) and{' '}
            <B>⏳ Pending</B> (sent, waiting for you), <B>🔄 Renewals</B> (licence renewals waiting
            for you), plus <B>💰 Has Credit</B> for customers holding credit. Click a customer to
            open their details; each booking in their <B>Booking History</B> opens that booking, and
            one with a deposit on hold says so. A customer&apos;s phone number (in the list and in
            their details) opens a WhatsApp chat with them. The search also finds their alternative
            number.
          </p>
          <Sub>Alternative number</Sub>
          <p>
            Some customers use a second WhatsApp: another number, or a WhatsApp @username that hides
            their number (for example when their main number has disappearing messages on, so what
            you send there vanishes). Add it in <B>Edit Customer Details</B> under{' '}
            <B>Alternative number or WhatsApp @username</B>, and tick{' '}
            <B>Message them on the alternative number</B> if that is the chat to use. It shows as{' '}
            <B>Alt:</B> next to their phone in Customers, on each of their bookings, in Counter and
            in Customer History, with <B>Message here</B> when ticked. A number opens WhatsApp; a
            @username is shown as text, so search it in WhatsApp. Only admins see and change it; the
            agreement and invoice keep the main phone.
          </p>
          <Sub>Checking documents</Sub>
          <Steps>
            <li>
              Open the customer. Their IC, licence and GDL images, IC number, licence and GDL
              expiry, phone, address and bank account are shown. Opening documents is recorded in
              the audit log.
            </li>
            <li>
              Check that the IC photo matches the name and IC number, the licence is valid and its
              expiry matches, and both photos are clear. If they sent a GDL, check its photo and
              expiry too: verifying the customer accepts it.
            </li>
            <li>
              Press <B>Verify Customer</B>. To refuse, press <B>Reject &amp; Re-submit</B>, give a
              reason and confirm: their IC number, documents and licence expiry are cleared and they
              must send them again.
            </li>
          </Steps>
          <Sub>GDL and commercial vehicles</Sub>
          <p>
            A car set to <B>Commercial vehicle (GDL required)</B> in Cars (all the panel vans) can
            only be booked online by a customer whose GDL (Goods Driving Licence) is valid until the
            return date. The car page tells customers, and checkout sends a customer without one to
            add it. The database checks it too. Other cars don&apos;t need a GDL.
          </p>
          <Bullets>
            <li>
              A verified customer adds or renews their GDL in <B>Verify Account</B>; it comes to you
              as <B>GDL to review</B> (below), like a licence renewal.
            </li>
            <li>
              You can add it yourself with <B>Edit Customer Details</B>: the GDL expiry and the GDL
              image.
            </li>
            <li>
              <B>Book for Customer</B> and the <B>Counter</B> don&apos;t block a customer without a
              GDL. Book for Customer warns you, and the booking page shows their GDL: check it in
              person before handing over a van.
            </li>
          </Bullets>
          <Sub>Licence and GDL renewals</Sub>
          <p>
            When a licence expires, the customer can&apos;t book until they renew it: in{' '}
            <B>Verify Account</B> they enter the new expiry date and upload a photo of the new
            licence (and a new IC photo if their IC number changed). They can also renew early,
            before it expires, or add or renew their GDL the same way. The customer gets a{' '}
            <B>Renewal</B> tag, and <B>Needs your attention</B> on the Dashboard lists it.
          </p>
          <Steps>
            <li>
              Open the customer. <B>Licence renewal to review</B> (or <B>GDL to review</B>) shows
              the old and new expiry (and any new IC number or address) and the new photos.
            </li>
            <li>
              Check the new photo matches the customer and the expiry date, then press{' '}
              <B>Approve update</B>: the new details replace the old ones and the customer can book
              again.
            </li>
            <li>
              Or press <B>Reject</B> and give a reason: nothing changes, and the customer sees the
              reason and can send it again.
            </li>
          </Steps>
          <p>
            Both are in the audit log. A licence or GDL that has already expired can&apos;t be
            approved.
          </p>
          <p>
            <B>Revoke Verification</B> takes verification away from a verified customer. They
            can&apos;t make new bookings; existing bookings stay.
          </p>
          <Sub>Editing a customer</Sub>
          <p>
            <B>Edit Customer Details</B> changes the name, phone, alternative number and bank
            account straight away (every bank change is in the audit log, with the last 4 digits).
            The IC number, address, licence and GDL expiry, and new IC, licence or GDL images are
            sensitive:
          </p>
          <Bullets>
            <li>
              In the Super Group they are saved immediately, and uploading new IC or licence images
              also marks the customer verified. Only upload documents you have checked.
            </li>
            <li>
              In other fleets they become a change request for the Super Group to approve. Track
              them under <B>My Requests</B>.
            </li>
          </Bullets>
          <Sub>Also on the customer page</Sub>
          <Bullets>
            <li>
              <B>Booking History</B>: the customer&apos;s bookings in your fleet.
            </li>
            <li>
              <B>Deposit Credit</B>: their balance with your fleet, with <B>Add Credit</B> and{' '}
              <B>Deduct Credit</B> (section 9). Credit is money a fleet owes the customer, so it
              stays with the fleet that gave it: it only pays deposits for that fleet&apos;s cars,
              and only that fleet can refund or deduct it. Another fleet&apos;s credit isn&apos;t
              shown and isn&apos;t yours to settle; the same goes for what a customer owes.
            </li>
            <li>
              Roles (super admins only): <B>Make Admin</B>, <B>Make Super Admin</B>,{' '}
              <B>Demote to Admin</B>, <B>Remove All Admin Access</B>. You can&apos;t change your own
              role.
            </li>
          </Bullets>
        </Section>

        {/* 6. Walk-in customers */}
        <Section
          id="walk-in"
          number={6}
          icon={UserPlus}
          iconClass="text-cyan-400"
          title="Walk-in (counter) customers"
        >
          <p>
            For a customer at the counter who has no account, go to <B>Customers</B> →{' '}
            <B>Create Customer</B>. You need their IC number, a Malaysian phone number, address,
            licence expiry, and photos of the IC and licence. Name, email, licence type and bank
            account are optional, but enter the name: it is printed on the agreement and invoice.
            <B>Licence type</B> (CDL, Competent Driving Licence; or GDL, Goods Driving Licence) is
            only a note on the customer&apos;s page. For a panel van, add their GDL expiry and photo
            afterwards with <B>Edit Customer Details</B>: those are what bookings check (section 5).
            Add the bank account when you can (now, or later with Edit Customer Details): it is
            where you refund the deposit, and the customer needs it to book online. The customer is
            created already verified, without a login they can use yet. Then book a car for them
            with <B>Book for Customer</B> (section 8).
          </p>
          <Sub>When the customer later signs in</Sub>
          <p>
            If they sign in on rent2go.my (Google or email) and enter the same mobile number on
            Complete Profile, the site asks for their IC number. When it matches, the counter record
            (bookings, credit and verified status) moves into their own account. Only a few wrong IC
            attempts are allowed per day. If you entered their email when creating them, they can
            also set a password with <B>Forgot password</B> on the sign-in page and use the counter
            record directly.
          </p>
          <p>
            If they signed in before you added their mobile number to the counter record, the site
            asks for their IC the next time they visit, once the numbers match (at most once a day;
            they can press <B>Skip for now</B>). So add the number they use as soon as you have it.
            A customer who already has an IC on their account is only asked when it is the same IC.
          </p>
          <Note title="Counter customers sign the agreement on your device">
            Pickup needs a signed rental agreement. A counter customer doesn&apos;t need an account
            for it: on the booking page press <B>Sign at Counter</B>, check their IC, and hand them
            your phone or tablet to read and sign (section 7.3).
          </Note>
        </Section>

        {/* 7. Bookings */}
        <Section
          id="bookings"
          number={7}
          icon={CalendarDays}
          iconClass="text-violet-400"
          title="Bookings: from hold to return"
        >
          <p>A booking moves through these statuses:</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="text-slate-400 text-left">
                  <th className="border border-white/10 p-2 bg-white/5">Status</th>
                  <th className="border border-white/10 p-2 bg-white/5">Meaning</th>
                  <th className="border border-white/10 p-2 bg-white/5">What happens next</th>
                </tr>
              </thead>
              <tbody>
                {STATUSES.map((s) => (
                  <tr key={s.name}>
                    <td className={`border border-white/10 p-2 font-semibold ${s.color}`}>
                      {s.name}
                    </td>
                    <td className="border border-white/10 p-2">{s.meaning}</td>
                    <td className="border border-white/10 p-2">{s.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Note title="Enforced rules">
            <p>
              • <B>Confirm</B> only after the deposit is verified.
            </p>
            <p>
              • <B>Mark Picked Up</B> only after the rental agreement is signed <em>and</em> the
              full rental payment is verified. The deposit does not count towards the rent. If the
              car has already gone out before the customer signed, an admin can still mark it picked
              up by giving a reason (7.5). The payment rule has no such exception.
            </p>
            <p>
              • <B>Mark Returned</B> only after the car was picked up.
            </p>
          </Note>

          <Sub>The Bookings page</Sub>
          <p>
            <B>Bookings</B> has two sections, each with its count:
          </p>
          <Bullets>
            <li>
              <B>In progress</B>: Hold, Deposit Paid, Confirmed and Picked Up. Cars out now come
              first under <B>With the customer now</B>, due back soonest at the top. The rest are
              under <B>Coming up</B>, next pick-up at the top.
            </li>
            <li>
              <B>Completed</B>: Returned, Cancelled and Expired, newest first and grouped by month.
              The list shows 50 at a time; press <B>Show more</B> for older ones.{' '}
              <B>Deposit on hold</B> narrows it to returned cars whose deposit still waits to be
              settled.
            </li>
          </Bullets>
          <p>
            A booking moves to Completed by itself as soon as it is marked Returned, cancelled or
            expired. The buttons under each section narrow it to one status. Search looks through
            both sections: the counts show where the matches are. When you open a booking and go
            back, you return to the same section and filter.
          </p>

          <Sub>Where customers pay</Sub>
          <p>
            At checkout (the deposit), in My Bookings (the rental) and on the invoice (since 18 Dec
            2026), customers see the fleet&apos;s own bank account: the account number and name with
            Copy buttons (not on the invoice), the DuitNow QR with a Save button, the amount, and
            the booking code to put as the transfer reference (the first 8 characters of the booking
            ID, as on the receipt and invoice). BuBat Resources&apos; cars show its RHB account,
            2570 1400 0073 29. A fleet without an account on the site (Bocah Trading for now) still
            tells customers to WhatsApp the admin for the bank details. To add or change a
            fleet&apos;s account, ask for it to be added to the site.
          </p>

          <Sub>7.1 Checking a deposit</Sub>
          <Steps>
            <li>
              Open the booking from <B>Deposits to Check</B> on the Dashboard, or from{' '}
              <B>Bookings</B> → <B>In progress</B> → <B>Deposit Paid</B>.
            </li>
            <li>
              Under <B>Payment Receipts</B> → <B>Deposit Receipt</B>, click <B>View Receipt</B>.
              Check the amount matches the deposit shown, and that the money is in your account.
            </li>
            <li>
              Press <B>✓ Verify</B>. The deposit and its payment are marked verified. Nothing goes
              to the customer&apos;s credit yet: the deposit is held until the car is returned.
            </li>
            <li>
              If the receipt is wrong, press <B>✗ Reject</B> and contact the customer.
            </li>
          </Steps>
          <Note tone="warn" title="48-hour deadline">
            A deposit not verified within 48 hours of being submitted (including a rejected one) is
            released automatically: the booking becomes EXPIRED, the car is freed, and any credit
            the customer used is returned to them. The booking page shows the deadline
            (&quot;Released automatically on …&quot;). Counter bookings made with{' '}
            <B>Book for Customer</B> are never released this way.
          </Note>
          <Bullets>
            <li>
              A deposit fully covered by the customer&apos;s credit is verified automatically.
            </li>
            <li>
              Not paid yet (a counter booking paying at pick-up, or cash)? When the money comes in,
              press <B>✓ Mark Deposit Received</B>, choose cash or transfer and the date, and add
              the receipt if there is one.
            </li>
          </Bullets>

          <Sub>7.2 Confirming</Sub>
          <p>
            Press <B>Confirm</B> on the booking page. On the <B>Bookings</B> list, a <B>Confirm</B>{' '}
            button appears once the deposit is verified; before that the row shows{' '}
            <B>Check deposit</B>.
          </p>

          <Sub>7.3 The rental agreement</Sub>
          <Bullets>
            <li>
              Online customers sign at checkout, on their own phone or computer, before they can pay
              the deposit: they read the terms and sign with their finger or mouse. So a booking you
              review already has its signed agreement. Names, IC, car, dates and prices come from
              the booking, not from what the customer types.
            </li>
            <li>
              The agreement&apos;s <B>Kadar Sewa / Daily Rate</B> is what the customer actually
              pays: the booking&apos;s rent divided by its days, shown with the number of days. So a
              price changed with <B>Change price</B>, a package or a long-rental discount shows as
              charged, e.g. RM4,000 for 30 days shows RM133.33/hari × 30 hari, not the car&apos;s
              listed daily price. The signed copy saves the same rate (since 21 Nov 2026; older
              signed agreements keep the listed price they saved).
            </li>
            <li>
              Counter bookings start unsigned: the booking page shows{' '}
              <B>Rental Agreement Not Signed</B>. Press <B>Copy Agreement + Terms Links</B> and
              paste it into WhatsApp (a customer with an account signs it in My Bookings), or, with
              the customer in front of you, press <B>Sign at Counter</B>. Since 23 Nov 2026 the
              button copies a short message in Malay and English with two links: the agreement to
              sign, then rent2go.my/terms. Always send both: the agreement page needs the customer
              to sign in, but the terms page opens without an account, so they can read the terms
              first. If you type the message yourself, still put rent2go.my/terms in it. In WhatsApp
              the agreement link shows as <B>Rental agreement · Booking</B> and the booking number
              (the first 8 characters of the booking ID), so the customer can tell it apart from a
              car link.
            </li>
            <li>
              A <B>returned</B> booking that was never signed online (for example a past rental
              entered from the records) shows a grey <B>No Signed Agreement on File</B> card with
              the return date instead, and no links to send: the rental is over, so there is nothing
              to sign. A booking with no deposit says so under Payment Receipts, with no refund
              line. Once the car is picked up, an unsigned booking says the car is already with the
              customer, and you can still send the link or sign at the counter.
            </li>
            <li>
              <B>Sign at Counter</B> opens the agreement with the customer&apos;s name, IC and phone
              and a note that you are signing in person. Check their IC, then hand over your device:
              they read, sign and tick the box. It is saved as the customer&apos;s own agreement,
              marked &quot;signed in person at the counter&quot;, and the audit log records your
              name. Use it only with the customer present. When you are done, <B>Back to Booking</B>{' '}
              returns to the booking page.
            </li>
            <li>
              <B>Someone else drives</B> (since 2 Jan 2027): when the person who signs is not the
              one who drives, for example a son signs and his father drives, use the <B>Driver</B>{' '}
              card under the agreement on the booking page. Press <B>Add Driver</B>, enter the
              driver&apos;s name as on his IC, his IC number and his licence (e.g.{' '}
              <i>Lesen D + GDL D, sah hingga 30/07/2027</i>), then <B>Save Driver</B>. The agreement
              then shows a <B>Pemandu Yang Dibenarkan / Authorised Driver</B> section under the
              renter, before and after signing. A driver added after the agreement was signed shows
              there as added after signing, with the date. Check the driver&apos;s licence (and GDL
              for a van) as you would the renter&apos;s. The renter who signs stays the one on the
              agreement. <B>Remove Driver</B> goes back to the renter driving. Changes are in the
              booking history.
            </li>
            <li>
              Once signed you see the signature and <B>View Full Agreement</B>, which has a{' '}
              <B>Print / Save PDF</B> button. The printout leaves out the website&apos;s top bar and
              keeps each clause on one page. The PDF is named after the booking, e.g.{' '}
              <i>Rent2Go Agreement VJC5290 29CC0E1F Muhammad Ikram bin Roslan.pdf</i>. An agreement
              can only be signed once.
            </li>
          </Bullets>

          <Sub>7.4 The full rental payment</Sub>
          <p>
            The customer pays the whole rental total separately from the deposit. In My Bookings
            they upload the transfer receipt once the booking is confirmed. Then:
          </p>
          <Bullets>
            <li>
              Click <B>View Receipt</B> under <B>Full Payment</B>, check it, and press{' '}
              <B>✓ Verify Full Payment</B>.
            </li>
            <li>
              After an extension, the customer pays the extra and uploads a new receipt the same
              way. It is added; the earlier receipts stay. <B>Full Payment</B> then lists them all (
              <B>Receipt 1</B>, <B>Receipt 2</B>…) with the amount and date of each, and the new one
              says &quot;waiting to be checked&quot; until you verify it.
            </li>
            <li>
              If they sent you the receipt another way, use <B>Upload receipt</B> on their behalf,
              then verify it.
            </li>
            <li>
              Paid in cash at the counter? Press <B>✓ Mark Full Payment Received (cash)</B>.
            </li>
            <li>
              Did the customer pay a workshop for a repair that is ours to pay, and take it off the
              rental? Record that first (7.13). <B>Full Payment</B> then shows only what is left to
              pay, and verifying it records that amount.
            </li>
            <li>
              Did the rental get dearer after it was paid (<B>Extend</B>, or a higher price, 7.14)?{' '}
              <B>Full Payment</B> opens again for the difference only. The customer uploads a
              receipt for it in My Bookings (while the booking is Confirmed or Picked Up), or you
              record it as above. If it got cheaper, the difference goes to their credit.
            </li>
          </Bullets>

          <Sub>7.5 Pickup</Sub>
          <p>
            When the customer collects the car, check their IC and licence in person, then press{' '}
            <B>Mark Picked Up</B>. If the full payment isn&apos;t verified, you get a message saying
            what is missing.
          </p>
          <p className="mt-2">
            <B>Picked up at.</B> Mark Picked Up asks the time the car went out. On the pick-up day
            it suggests the time now; on another day, the booked time. Change it if the car went out
            at another time. The return time moves with it, so the rental keeps its length (24 hours
            a day): booked 10:00am to 10:00am the next day and picked up at 10:35am, it is due back
            at 10:35am. The dialog shows the new return before you save. Leave the time empty if you
            don&apos;t know it: the booked times stay.
          </p>
          <p className="mt-2">
            If the agreement isn&apos;t signed, <B>Mark Picked Up</B> opens{' '}
            <B>Mark Picked Up Without a Signed Agreement</B>. Before the handover, cancel it and
            have the customer sign first: send <B>Copy Agreement + Terms Links</B> or use{' '}
            <B>Sign at Counter</B> (7.3). If the car is already with the customer, type why (for
            example &quot;Collected at 1pm before signing; signs at the return&quot;) and press{' '}
            <B>Mark Picked Up</B>. The reason shows in the booking history as &quot;Picked up before
            the agreement was signed&quot;. The booking keeps the Rental Agreement Not Signed card,
            so the customer can still sign online or at the counter.
          </p>

          <Sub>7.6 Return, late return and damage</Sub>
          <Steps>
            <li>
              Inspect the car: return time, fuel, cleanliness and damage. Take photos of any damage.
            </li>
            <li>
              Press <B>Mark Returned</B>. In <B>Return car</B>, check the <B>Returned on</B> date.
            </li>
            <li>
              For each charge press <B>Add charge</B>, choose <B>Late return</B>, <B>Cleaning</B>,{' '}
              <B>Fuel</B>, <B>Damage</B> or <B>Other</B>, and type the amount. A note is optional
              (e.g. &quot;6 hours late&quot;) but required for Damage and Other. The
              agreement&apos;s rates (terms version 3, signed from 17 Nov 2026, the same for every
              fleet):
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <strong>Late return:</strong> RM10 an hour under 1300cc, RM15 an hour for 1300 to
                  1699cc, RM20 an hour for 1700cc and above. More than 5 hours late counts as a full
                  extra day&apos;s rent. Count from the return time, which is 24 hours after the
                  actual pick-up (7.9).
                </li>
                <li>
                  <strong>Fuel:</strong> what it costs to fill it back to the pick-up level.{' '}
                  <strong>Cleaning:</strong> RM30.
                </li>
                <li>
                  <strong>Damage:</strong> the actual cost (repairs insurance doesn&apos;t pay, the
                  insurance excess and claim costs, the lost NCD, the rent lost while it is in the
                  workshop), up to the damage table&apos;s amount for its cc and days in the
                  workshop. Theft or a write-off: the &quot;more than 7 days&quot; amount. No limit
                  (full cost) for an unapproved or unlicensed driver, drink or drugs, dangerous
                  driving or a serious traffic offence, forbidden use, outside the Peninsula, keys
                  left in the car, no police report within 24 hours, or a claim the insurer refuses
                  through the renter&apos;s fault. A deposit can be held until an insurance claim is
                  settled.
                </li>
              </ul>
              The renter&apos;s signed agreement shows which terms they signed: version 1 (before 16
              Nov 2026: RM10/RM15/RM20 an hour, RM20 cleaning and the damage table, without these
              details) or version 2 (16 Nov 2026: as above but RM20 cleaning). Leave the list empty
              if the car came back on time and in good condition.
            </li>
            <li>
              The summary shows the deposit held, the charges, what comes off the deposit, what goes
              back to the customer&apos;s credit, and anything they still owe. Press{' '}
              <B>Mark Returned</B>.
            </li>
          </Steps>
          <Bullets>
            <li>
              <strong>Back before the booked return date?</strong> <B>Mark Returned</B> doesn&apos;t
              change the price. To give back the unused days, use <B>End early</B> (7.14), before or
              after marking it returned. The form reminds you when the date is earlier than booked.
            </li>
            <li>
              Charges come off this booking&apos;s deposit; the rest of the deposit goes to the
              customer&apos;s credit. The customer sees each charge and its note in My Bookings and
              on the invoice.
            </li>
            <li>
              <strong>More than the deposit?</strong> The rest is shown as owed, on the booking
              under <B>Return &amp; Charges</B> and in the customer&apos;s My Bookings. When you
              collect it, enter the amount, choose <B>Cash</B> or <B>Bank transfer</B>, optionally
              attach the receipt, and press <B>Record Payment</B>.
            </li>
            <li>
              <strong>Damage needs a quote?</strong> Tick{' '}
              <B>Hold the deposit until the damage cost is known</B>. Nothing goes to the
              customer&apos;s credit. When you know the cost, press <B>Settle Deposit</B> under{' '}
              <B>Return &amp; Charges</B> and enter the charges there.
            </li>
            <li>
              <strong>Found something later?</strong> <B>+ Add a charge found later</B>. The deposit
              was already settled, so the charge is owed by the customer.
            </li>
            <li>
              <strong>Wrong charge?</strong> Press <B>Remove</B> next to it and give a reason; any
              part taken from the deposit goes back to the customer&apos;s credit. Once a payment
              for charges has been recorded, charges can&apos;t be removed; use <B>Add Credit</B> to
              give money back instead.
            </li>
            <li>
              Refund the rest of the deposit as the customer prefers: transfer it to their bank
              account, shown on the booking page under <B>Customer</B> (press <B>Copy</B> for the
              account number), then record it on the booking page under{' '}
              <B>Invoice &amp; Receipts</B> → <B>Record Refund</B>: the amount, bank transfer or
              cash, the transfer reference and the slip (kept under Records). It comes off their
              credit and gives the customer a refund receipt. Use <B>Deduct Credit</B> on the
              customer page only for anything that isn&apos;t money paid back to them. Or leave it
              as credit for their next booking. The agreement promises the refund within 7 working
              days.
            </li>
          </Bullets>

          <Sub>7.7 Cancelling</Sub>
          <Bullets>
            <li>
              Customers can cancel their own booking while it is HOLD or DEPOSIT_PAID. Admins use{' '}
              <B>Cancel</B> on the booking page (HOLD, DEPOSIT_PAID or CONFIRMED) or on the list. A
              picked-up booking can&apos;t be cancelled.
            </li>
            <li>
              Money is handled automatically. A verified deposit goes back to the customer&apos;s
              credit, up to the deposit money recorded as received (a deposit marked verified but
              never paid gives nothing back, section 9). If the deposit wasn&apos;t verified yet,
              only the credit they applied comes back; refund any cash part by hand if you received
              it.
            </li>
            <li>
              A customer who cancels <strong>3 days or more</strong> before pick-up gets the deposit
              back in full (it goes to their credit by itself). Cancelling{' '}
              <strong>less than 3 days</strong> before: the agreement allows a penalty of 25% of the
              rental total; take it with <B>Deduct Credit</B> if you charge it. (Agreements signed
              before 17 Nov 2026 allow the 25% at any time.)
            </li>
            <li>
              Moving the dates instead: free with 3 days&apos; notice, to dates within 1 month, if
              the car is free. Use <B>Edit Dates &amp; Times</B> (7.9).
            </li>
            <li>
              If <strong>you</strong> cancel (the car broke down, or you can&apos;t provide it), the
              agreement promises everything back in full, or another car if the customer agrees.
              Don&apos;t take a penalty.
            </li>
          </Bullets>

          <Sub>7.8 Expired bookings and reactivation</Sub>
          <p>
            Open the booking and press <B>Reactivate → Deposit Paid</B>, give a reason, and confirm.
            This only works if no other booking has taken those dates. A reactivated booking is not
            released again by the 48-hour rule. Then verify the deposit as usual.
          </p>

          <Sub>7.9 Changing dates and times</Sub>
          <p>
            <B>Edit Dates &amp; Times</B> works while a booking is HOLD, DEPOSIT_PAID or CONFIRMED,
            and refuses dates that overlap another booking for the same car. Once the car is picked
            up it becomes <B>Edit Times</B>: the dates are fixed (use Extend or End early), the
            times can still change.
          </p>
          <p className="mt-2">
            <B>Times.</B> Each booking has a pick-up time and a return time (Malaysia time). Online
            customers choose the pick-up time and their return time is the same. For bookings you
            make, set them here when you know them. Leave a time empty if it isn&apos;t known: the
            whole day then counts as booked, as before. With both times set:
          </p>
          <Bullets>
            <li>
              The car can go back and out again on the same day. For example, a rental back at 2am
              on the 11th and the next one picked up at 10am on the 11th. Both the first
              booking&apos;s return time and the next booking&apos;s pick-up time are needed, or the
              site still treats the day as taken.
            </li>
            <li>
              The rental is counted in hours. 2pm on the 9th to 2am on the 11th is{' '}
              <B>1 hari 12 jam</B>, and the agreement shows the rent as &quot;RM340 untuk 1 hari 12
              jam&quot; instead of a price per day. Whole days still show &quot;RM200/hari × 2
              hari&quot;. The invoice does the same.
            </li>
            <li>
              For a part day at a special price (for example RM220 for the day plus RM120 for half a
              day), set the times here and the total with <B>Change price</B>.
            </li>
          </Bullets>
          <p className="mt-2">
            <B>The return time follows the pick-up.</B> A rental is due back 24 hours (times the
            number of days) after the car was actually picked up, not the booked time. The site does
            this for you: change the pick-up time (here, or with Mark Picked Up, 7.5) and the return
            moves by the same amount, so 10:00am to 10:00am picked up at 10:35am becomes 10:35am to
            10:35am, and 2pm to 2am picked up at 2:30pm becomes 2:30pm to 2:30am. If the return is
            different, change it afterwards in the same form: once you change the return yourself,
            it stays as you set it. Moving the pick-up date leaves the return alone. Count any late
            return from the return time (7.6).
          </p>
          <Note tone="warn">
            Edit Dates moves a booking and does not recalculate the price. To make a rental longer
            or shorter, use <B>Extend</B> or <B>End early</B> under <B>Change Rental</B> (7.14):
            they price the change and settle the money. A signed agreement keeps the dates the
            customer signed for.
          </Note>

          <Sub>7.10 Deleting a booking</Sub>
          <p>
            <B>Delete</B> is for test bookings and mistakes. For a real booking that won&apos;t go
            ahead, use <B>Cancel</B>. Deleting removes the booking, its payments and its signed
            agreement. The customer&apos;s credit history and the audit log are kept. Credit the
            customer applied, or a deposit they actually paid and haven&apos;t had back, goes back
            to their credit first. A deposit that was never paid (no deposit payment recorded) gives
            nothing back.
          </p>

          <Sub>7.11 What the booking page shows</Sub>
          <Bullets>
            <li>
              <B>Rental Agreement</B> card (from DEPOSIT_PAID): if not signed,{' '}
              <B>Copy Agreement + Terms Links</B> (one message with both links, 7.3) and{' '}
              <B>Sign at Counter</B>; once signed, the signature, who signed and when (with &quot;in
              person at the counter&quot; if it was signed on your device) and{' '}
              <B>View Full Agreement</B>.
            </li>
            <li>
              <B>Rental Details</B>: car, dates, total, deposit, credit applied, actual return date.
            </li>
            <li>
              <B>Customer</B>: name, email, phone and the note from checkout or Book for Customer.
              The phone number is green: tap it to open a WhatsApp chat with the customer (the
              WhatsApp app on a phone, WhatsApp Web on a computer).
            </li>
            <li>
              <B>Payment Receipts</B>: deposit and full payment with their status and buttons. A
              line under the deposit says whether it is still held or when it was added to the
              customer&apos;s credit.
            </li>
            <li>
              <B>Invoice &amp; Receipts</B>: <B>View Invoice</B>, then every official receipt: one
              per payment received (RCP-…) and one per refund paid back (RFD-…), each with its own
              link. When the customer holds credit with your fleet, <B>Record Refund</B> records
              money you paid back to them (7.6, section 10).
            </li>
            <li>
              <B>Identity Documents</B>: the customer&apos;s IC and licence.
            </li>
            <li>
              <B>Change Rental</B> (from DEPOSIT_PAID): every change to the price, dates or car, the
              price now and the rent left to pay, with <B>Change price</B>, <B>Extend</B>,{' '}
              <B>End early</B> and <B>Replace car</B> (7.14).
            </li>
            <li>
              <B>Paid to Workshop</B> (from CONFIRMED): repairs the customer paid the workshop for
              us, with the bill, where the money went, and <B>+ Customer paid a workshop for us</B>{' '}
              (7.13).
            </li>
            <li>
              <B>Return &amp; Charges</B> (after the return): a held deposit with{' '}
              <B>Settle Deposit</B>, each charge, what the customer owes with <B>Record Payment</B>,
              and <B>+ Add a charge found later</B>.
            </li>
            <li>
              <B>Payment Records</B>: every payment (deposit, full payment, charge payment) with
              amount, method, status, reference and date.
            </li>
            <li>
              <B>Audit Log</B>: every step, who did it and when (section 15).
            </li>
            <li>
              <B>Timeline</B>: created, last updated and returned dates.
            </li>
          </Bullets>

          <Sub>7.12 The Bookings list</Sub>
          <p>
            Filter by status with the tabs, and search by customer name, phone number, email or the
            start of the booking ID. Quick buttons: <B>Confirm</B> (once the deposit is verified),{' '}
            <B>Check deposit</B> and <B>Cancel</B>. Click the arrow to open a booking.
          </p>

          <Sub>7.13 Customer paid a workshop for us</Sub>
          <p>
            Sometimes a car needs a repair that is ours to pay (a breakdown, a service, wear and
            tear), and the customer pays the workshop and takes it off what they owe us. Record it
            on the booking, so the rental still counts in full, the repair shows as an expense of
            the car, and the customer&apos;s invoice adds up.
          </p>
          <Steps>
            <li>
              Get the workshop&apos;s bill and receipt (showing the car&apos;s plate and that it is
              paid), and the customer&apos;s agreement to the amount in writing (WhatsApp is fine).
              Check with the workshop that nothing is still owed.
            </li>
            <li>
              Open the booking. Under <B>Paid to Workshop</B> press{' '}
              <B>+ Customer paid a workshop for us</B>.
            </li>
            <li>
              Enter the <B>Workshop</B>, <B>What was repaired</B>, the <B>Amount paid</B> and the{' '}
              <B>Date the customer paid</B>, and attach the bill and receipt. The summary shows
              where the money goes. Press <B>Record Workshop Payment</B>.
            </li>
          </Steps>
          <Bullets>
            <li>
              The amount comes off what the customer owes us on this booking, in order: the rental
              still to pay, then charges owed, then the rest goes to their credit balance (refund
              it, or leave it for their next booking).
            </li>
            <li>
              Example: rental RM1,000, workshop RM300. <B>Full Payment</B> shows RM700; verify that
              when they pay. Sales shows RM1,000 rental and a RM300 repair expense for the car.
            </li>
            <li>If it covers the whole rental, the full payment is verified automatically.</li>
            <li>
              Record it before verifying the full payment. If the customer already uploaded a
              receipt for the full rental, verify that first; the workshop amount then goes to their
              credit.
            </li>
            <li>
              The repair is added to <B>Expenses</B> for the car as paid by the customer, with the
              files. It can&apos;t be deleted there.
            </li>
            <li>
              <strong>Entered by mistake?</strong> Press <B>Remove</B> next to it and give a reason.
              Everything it did is undone, and its expense is deleted: the rent it paid is to pay
              again under <B>Full Payment</B>, and the charges it paid are owed again. It can&apos;t
              be removed once the customer has used the credit it gave them; correct the balance
              with <B>Add Credit</B> or <B>Deduct Credit</B> instead.
            </li>
            <li>
              A counter customer without an account has no credit balance, so the amount can be at
              most what they owe on the booking.
            </li>
          </Bullets>
          <Note tone="warn">
            If the customer caused the damage, the repair is their cost. Don&apos;t record it here:
            they still pay the full rental.
          </Note>

          <Sub>7.14 Changing a rental: price, extend, end early, replace car</Sub>
          <p>
            The <B>Change Rental</B> card on the booking page lists every change (the customer sees
            extensions, early returns and replacement cars in My Bookings, on the invoice and on the
            agreement; a price change only as the new rent) and has four buttons:
          </p>
          <Bullets>
            <li>
              <B>Change price</B> (Deposit Paid to Returned): a discount agreed with the customer,
              or a correction. Any admin can do it, and a reason is required. The reason and the
              earlier price stay on the admin pages only: the customer sees just the agreed rent, on
              the invoice, the agreement and My Bookings, never what it was before (owner, 9 Dec
              2026). If the customer already paid more than the new price, the difference goes to
              their credit; if the price goes up, the rest is to pay under <B>Full Payment</B>. The
              deposit doesn&apos;t change.
            </li>
            <li>
              <B>Extend</B> (Confirmed or Picked Up): choose the new return date. The extra rent is
              worked out at the rate for the new length (so a rental that reaches 7 or 30 days gets
              the long-rental discount); type a different amount if you agreed one, with a reason.
              It is refused if the car is booked by someone else in those days, and tells you the
              last free day. The extra rent shows under <B>Full Payment</B>: record it as usual
              (receipt or cash) when the customer pays.
            </li>
            <li>
              <B>End early</B> (Confirmed, Picked Up or Returned): choose the last day and why.{' '}
              <B>Customer&apos;s choice</B>: the unused days less the agreement&apos;s 25% penalty
              on those unused days, monthly rentals included (an agreement signed before 16 Nov
              2026: 25% of the whole rental; the form works out which).{' '}
              <B>Car broke down, no replacement</B>: the unused days, no penalty (or, if the
              customer prefers, extend the rental by the same days free instead). You can type a
              different amount (up to the unused days), with a reason. What the customer paid above
              the new price goes to their credit. The rental keeps at least one day; to stop it
              before that, <B>Cancel</B> it. The car is free again after the new date. This does not
              mark the car returned: use <B>Mark Returned</B> as usual.
            </li>
            <li>
              <B>Replace car</B> (Confirmed or Picked Up): choose another car of the fleet. Before
              pickup the whole booking moves to it; once picked up, choose the day it starts. Same
              price. Tick <B>Mark … unavailable</B> to stop the broken car being booked until you
              make it available again in Cars. It is refused if the new car is booked in those days.
              Sales splits the rental between the two cars by days.
            </li>
          </Bullets>
          <Bullets>
            <li>
              A counter customer without an account has no credit balance: when money is due back to
              them, the message tells you to refund it by hand.
            </li>
            <li>
              Each change is listed with its date and time. The Audit Log shows who made it (Dates
              changed, Price changed, Car replaced). Money that goes back is in the customer&apos;s
              credit history.
            </li>
            <li>
              To move a booking to other dates at the same price before pickup, use{' '}
              <B>Edit Dates &amp; Times</B> (7.9) instead.
            </li>
          </Bullets>
          <Note tone="info" title="Example: early return">
            12 days for RM1,512, the customer stops after 3. Unused: 9 days, RM1,134. Penalty: 25%
            of RM1,134 = RM283.50. Taken off the rental: RM850.50, which goes back to the
            customer&apos;s credit if they had paid. The rental is now RM661.50. (Under an agreement
            signed before 16 Nov 2026 the penalty is 25% of RM1,512 = RM378, so RM756 comes off.)
          </Note>
        </Section>

        {/* 8. Book for Customer */}
        <Section
          id="counter-booking"
          number={8}
          icon={ClipboardList}
          iconClass="text-orange-400"
          title="Book for Customer"
        >
          <p>
            Use this for bookings made at the counter or over the phone: <B>Customers</B> →{' '}
            <B>Book for Customer</B>. For a rental that has already started or finished (a deal made
            on WhatsApp, a past rental already paid), or a customer without an account, use the{' '}
            <B>Counter</B> instead (section 2).
          </p>
          <Steps>
            <li>
              <B>Select Customer</B>: search by name, phone, IC or email. Only verified customers
              with a licence that hasn&apos;t expired can be booked, the same rule as online. Others
              are marked <B>Not verified</B> or <B>Licence expired</B>; verify them or update their
              licence on <B>Customers</B> first. Press <B>Next → Select Car</B>.
            </li>
            <li>Choose the car.</li>
            <li>
              Pick the dates. If they overlap another booking, the page shows which one and
              won&apos;t continue. An online checkout in progress holds the car for up to 10
              minutes.
            </li>
            <li>
              Check the price and the <B>Deposit</B>. The price is days × the car&apos;s daily
              price, less the car&apos;s long-rental discount (section 4). For a price agreed with
              the customer, enter the <B>Agreed price</B> and the <B>Reason</B>; the customer sees
              only the agreed price, the reason stays on the admin pages. The deposit starts at the
              online rule (30% of the price, at least RM100); you can change it, but not below
              RM100.
            </li>
            <li>
              If the customer has credit with your fleet, <B>Use the customer&apos;s credit</B> is
              ticked: it pays the deposit first and the page shows what is left <B>to collect</B>.
              Untick it to keep their credit. If credit covers the whole deposit, it is recorded as
              received. Credit with another fleet isn&apos;t shown or used.
            </li>
            <li>
              Optionally add <B>Notes</B> (for example, a phone booking). They show on the booking
              page exactly as typed: press Enter for a new line, and leave a blank line between
              parts to keep long notes easy to read.
            </li>
            <li>
              <B>Initial Status</B>:
              <Bullets>
                <li>
                  <B>Confirmed</B>: you already have the deposit. It is recorded as received
                  straight away.
                </li>
                <li>
                  <B>Deposit Paid</B>: the deposit still needs checking. Afterwards use{' '}
                  <B>✓ Verify</B> for a receipt, or <B>✓ Mark Deposit Received</B> for cash.
                </li>
              </Bullets>
            </li>
            <li>
              Optionally upload the <B>Deposit Receipt</B>. The customer can open it from their My
              Bookings once they have an account.
            </li>
            <li>
              Review and press <B>Create Booking</B>. The system checks everything again (customer,
              dates, deposit) and saves the booking, its deposit payment and the audit entry in one
              step; if something is wrong you get a message and the booking is not created. You land
              on the booking page.
            </li>
          </Steps>
          <Bullets>
            <li>
              Counter bookings are not released after 48 hours: a Deposit Paid counter booking waits
              until you verify or cancel it.
            </li>
            <li>
              The audit log starts with <B>Booking created by admin</B> and your name.
            </li>
          </Bullets>
          <p>
            Continue as for any booking: agreement (<B>Sign at Counter</B> if the customer is with
            you, 7.3), full payment, pickup and return.
          </p>
        </Section>

        {/* 9. Credit */}
        <Section
          id="credit"
          number={9}
          icon={Wallet}
          iconClass="text-emerald-400"
          title="Deposits & customer credit"
        >
          <p>
            A customer&apos;s <B>credit</B> is money a fleet owes them, mostly deposits from
            finished rentals. It is always with the fleet that gave it: it only pays deposits for
            that fleet&apos;s cars, and only that fleet refunds or deducts it. Admins see a
            customer&apos;s credit with their own fleet; customers see their total next to their
            name, and on My Profile how much is with each rental company. At checkout the credit
            with that car&apos;s fleet is applied to the deposit automatically; if it covers the
            whole deposit, no receipt is needed. In <B>Book for Customer</B> you choose whether to
            use it (section 8).
          </p>
          <p>
            A customer without an account (a walk-in recorded at the Counter with a name and phone)
            has no credit. Refund their deposit by hand when the car comes back, then press{' '}
            <B>Deposit refunded</B> on the Counter (tap the car, or the <B>Deposits to refund</B>{' '}
            chip).
          </p>
          <Sub>When credit is added automatically</Sub>
          <Bullets>
            <li>
              <B>Mark Returned</B> (or <B>Settle Deposit</B> for a held one): the booking&apos;s
              deposit, less the charges you entered.
            </li>
            <li>A booking cancelled after its deposit was verified: the deposit money received.</li>
            <li>
              A booking cancelled or released (48 hours) before its deposit was verified: the credit
              the customer had applied to it.
            </li>
            <li>A deleted booking: whatever it still held, as above.</li>
            <li>Removing a charge that was taken from the deposit: that part (7.6).</li>
            <li>
              <B>Change price</B> or <B>End early</B> when the customer had already paid more rent
              than the new price: the difference (7.14).
            </li>
            <li>
              A workshop payment larger than what the customer owed on the booking: the rest (7.13).
            </li>
            <li>
              A past rental recorded at the Counter with the deposit <B>Kept as credit</B>: the
              deposit.
            </li>
          </Bullets>
          <p>
            A deposit goes back once per booking, and only up to the deposit money recorded as
            received (the booking&apos;s deposit payment). A booking marked as deposit verified with
            no deposit payment gives no credit back. Every change to a balance appears in the
            customer&apos;s credit history with its reason.
          </p>
          <Sub>Adding and deducting credit by hand</Sub>
          <p>
            Open the customer in <B>Customers</B>; the <B>Deposit Credit</B> section shows their
            credit with the fleet selected at the top. Credit is added and deducted for that fleet.
          </p>
          <Bullets>
            <li>
              <B>Add Credit</B>: amount, transaction date and a transfer receipt as proof
              (required), plus a reason. For example, a customer paying in advance.
            </li>
            <li>
              <B>Deduct Credit</B>: amount and a reason. Use it to record a deposit you refunded by
              transfer (&quot;Deposit refunded by transfer&quot;) or a cancellation penalty. Charges
              for a returned car belong on the booking instead (section 7.6), so the customer sees
              them. A deduction larger than their credit with your fleet is refused.
            </li>
          </Bullets>
          <Note title="Credit history can't be edited">
            Every change to a balance is kept in the customer&apos;s credit history, and the history
            always adds up to the balance. To correct a mistake, add or deduct the difference with a
            clear reason.
          </Note>
        </Section>

        {/* 10. Documents */}
        <Section
          id="documents"
          number={10}
          icon={FileSignature}
          iconClass="text-cyan-400"
          title="Agreements, receipts & invoices"
        >
          <Bullets>
            <li>
              <B>Payment slips</B> the customer sent (deposit and full payment; the site calls them
              receipts) open from the booking page (<B>View Receipt</B>) and from the
              customer&apos;s My Bookings (<B>Deposit Receipt</B>, <B>Payment Receipt</B>, one per
              rent payment after an extension: Payment Receipt 1, 2…). The customer can also open
              receipts you uploaded for their booking. Nobody else can. Links work for an hour;
              reload the page if one stops working. Each payment in <B>Payment Records</B> also has
              its own receipt link.
            </li>
            <li>
              <B>Records</B> on the booking page keep any other proof: the WhatsApp chat that
              arranged a rental, a paper agreement, extra receipts, deposit refund slips. Click{' '}
              <B>Add a record</B>, choose the kind, add an optional note and the photos or PDF. Only
              admins see them; adding or removing one shows in the audit log. Rentals from before
              the website were recorded this way, with the chat as proof.
            </li>
            <li>
              <B>Rental agreement</B>: <B>View Full Agreement</B> on the booking page, or{' '}
              <B>Agreement</B> in the customer&apos;s My Bookings. Both have <B>Print / Save PDF</B>
              . Still available after the car is returned. One signed on your device says
              &quot;Signed in person at the counter&quot;. The signed agreement keeps the car, dates
              and price as signed; changes made afterwards (7.14) are listed below it under{' '}
              <B>Changes after signing</B>, with the return date and rental now. A counter customer
              without an account can&apos;t open My Bookings, so print the agreement and invoice for
              them from the booking page.
            </li>
            <li>
              <B>Invoice</B>: available once the deposit or full payment is verified, from{' '}
              <B>View Invoice</B> on the booking page or <B>Invoice</B> in My Bookings. It lists the
              rental at the agreed rent (with its long-rental discount), each change to it
              (extension, early return, replacement car; a price change is not listed, the rental
              line just shows the agreed rent), any rent given back to the customer&apos;s credit,
              the refundable deposit, the amount paid, anything the customer paid the workshop for
              us (and what it was taken off), and any charges after the rental (what came off the
              deposit and what is still owed). Under the invoice number it says{' '}
              <B>Dibayar Penuh / Paid in Full</B> (green) or{' '}
              <B>Belum Dibayar Penuh / Not Fully Paid</B> (red). While anything is unpaid, the
              totals end with a red <B>Baki / Balance Due</B> (split into rent and deposit), and the
              box at the bottom reads <B>Bayaran Belum Selesai / Payment Not Complete</B> with the
              balance and, before pick-up, that it is due before the car is collected. A deposit on
              its own is never shown as paid in full. A fleet with its own bank account on the site
              (BuBat Resources) also gets <B>Maklumat Bayaran / Payment Details</B>: account name,
              bank, account number, the booking code as the transfer reference and the DuitNow QR;
              other fleets&apos; invoices print no account. The fleet name comes from Fleet
              Settings; the phone number is the car&apos;s WhatsApp contact (section 4), the same
              number its WhatsApp button opens. Under Bill To it prints the customer&apos;s name,
              email and phone; a counter customer&apos;s placeholder login email (…@bubatrent.local)
              is left out. <B>Print / Save PDF</B> makes a PDF named after the invoice, e.g.{' '}
              <i>Rent2Go Invoice INV-29CC0E1F VJC5290 Muhammad Ikram bin Roslan.pdf</i>. The Terms
              page saves as <i>Rent2Go Terms and Conditions.pdf</i>. Its date is the day the booking
              was made (since 31 Dec 2026), so every copy of the same invoice shows the same date.
            </li>
            <li>
              <B>Official receipts</B> (since 31 Dec 2026): the invoice asks for payment; a receipt
              proves one payment was received. Every payment gets its own{' '}
              <B>Resit / Official Receipt</B> numbered RCP-… (deposit, rent, an extension&apos;s
              rent, charges after the rental), dated the day it was paid, with what it was for, the
              amount, how it was paid (bank transfer or cash), the invoice number and booking
              reference, and the <B>balance after this payment</B> (rent and deposit, or charges for
              a charge payment). The balance uses the agreed rent, so it never shows an earlier
              price. Every refund recorded with <B>Record Refund</B> gets a{' '}
              <B>Bayaran Balik / Refund</B> record numbered RFD-…, with how it was paid back and the
              reference. A partner&apos;s settlement gets no receipt (the customer didn&apos;t pay
              it). Open them from <B>Invoice &amp; Receipts</B> on the booking page, or{' '}
              <B>Official Receipt</B> and <B>Refund</B> in the customer&apos;s My Bookings.{' '}
              <B>Print / Save PDF</B> names the file after it, e.g.{' '}
              <i>Rent2Go Receipt RCP-5FBF54EB VQB5567 Jeffri bin Abd. Aziz.pdf</i>. Which to send
              (since 31 Dec 2026): the invoice before the customer pays; at pick-up, the rent
              receipt with the signed agreement (KkWana still gets the paid invoice and agreement);
              a receipt for each payment of charges. Deposit receipts and refund records stay on the
              site for anyone who asks.
            </li>
            <li>
              Customers can also print a simple booking receipt from <B>View Details</B> →{' '}
              <B>Print Receipt</B>. It also gives the car&apos;s WhatsApp contact for support.
            </li>
          </Bullets>
          <Note tone="info">
            Each fleet&apos;s invoices show its own SSM number and address: BuBat Resources
            (201603369817, PG0408963-K; Petaling Jaya) and Bocah Trading (202003204563, 003146703-M;
            Batu Caves). A new fleet&apos;s invoices show only its name and phone number until its
            details are added.
          </Note>
        </Section>

        {/* 11. Sales */}
        <Section id="sales" number={11} icon={DollarSign} iconClass="text-amber-400" title="Sales">
          <p>
            <B>Sales</B> shows, for the selected period (<B>This Month</B>, which it opens on,{' '}
            <B>Today</B>, <B>This Year</B>, <B>Last Year</B>, <B>All Time</B> or <B>Custom</B>). A
            rental counts in the period of its pickup date, so a booking made today for March shows
            under March, not Today. Expenses count by their expense date. <B>This Month</B> is the
            whole calendar month.
          </p>
          <Bullets>
            <li>
              <B>Rental Revenue</B>: rent received and kept, including what customers paid a
              workshop for us, less anything given back. This is your income. A rental whose car was
              replaced is split between the cars by days.
            </li>
            <li>
              <B>Charges Collected</B>: charges after rentals (late return, cleaning, fuel, damage)
              received so far, from deposits or paid separately. Also income. Anything still owed is
              shown under it.
            </li>
            <li>
              <B>Expenses Paid</B>: completed expense claims (section 12), including staff and
              partner salaries (shown under it). Claims still waiting to be paid are shown under it
              too.
            </li>
            <li>
              <B>Profit</B>: rental revenue plus charges collected, minus expenses paid (salaries
              included).
            </li>
            <li>
              <B>Deposits Received</B>: deposit money that came in. Refundable, so not income. The
              part a customer paid with their credit is not counted again.
            </li>
            <li>
              <B>Deposits Held Now</B>: deposits for bookings still running or on hold, whatever the
              period.
            </li>
            <li>
              <B>Revenue and Expenses Per Car</B>: for each car (with its plate), bookings, rental
              revenue, charges, expenses, profit and deposits. Salaries (staff &amp; partners) and
              general expenses (Others) each have their own row.
            </li>
          </Bullets>
          <p>Cancelled and expired bookings are not counted.</p>
        </Section>

        {/* 12. Expenses */}
        <Section
          id="expenses"
          number={12}
          icon={Receipt}
          iconClass="text-rose-400"
          title="Expenses & claims"
        >
          <p>Use Expenses to claim back money spent on the fleet (fuel, washing, repairs).</p>
          <Steps>
            <li>
              Click <B>Submit Claim</B>. Choose the <B>Car</B> (or <B>Others (General)</B>, or{' '}
              <B>Salary (staff &amp; partners)</B> for a staff member&apos;s or partner&apos;s pay),
              the <B>Expense Date</B> (today or earlier), the <B>Amount (RM)</B> (sen allowed, e.g.
              85.50) and a <B>Description</B>, and upload at least one invoice image.{' '}
              <em>Enforced</em>: the amount and description are required.
            </li>
            <li>
              The claim appears under <B>Pending</B>, with who submitted it. Whoever pays it back
              opens the claim, chooses <B>Upload payment receipt</B> and presses{' '}
              <B>Mark Complete</B>. It moves to <B>Completed</B>, showing who paid it, when, and a{' '}
              <B>Payment Receipt</B> link.
            </li>
            <li>
              A paid claim can&apos;t be changed. If it is wrong, delete it and submit it again. A
              claim entered by mistake can be deleted, with its images.
            </li>
            <li>
              <B>Salaries</B>: a staff member&apos;s or partner&apos;s pay for a month is a claim
              with <B>Salary (staff &amp; partners)</B>, dated the last day of the month worked. For
              a partner paid a share of the profit, record the whole month&apos;s share (salary plus
              commission). A month not settled yet stays <B>Pending</B> until it is. Filter the list
              with <B>Salaries</B>. They count in the fleet&apos;s expenses and profit on Sales.
            </li>
          </Steps>
          <p>
            A repair the customer paid the workshop for (7.13) appears here by itself, already paid,
            marked <B>Paid by the customer to the workshop</B>, with a link to the booking. Remove
            it from the booking, not here.
          </p>
          <p>
            Filter by car and date. The total at the top follows the filters: what was paid, and
            what is still waiting to be paid. Submitting, paying, changing and deleting a claim are
            all recorded in the audit log, with who did it.
          </p>
        </Section>

        {/* 13. Fleet */}
        <Section
          id="fleet"
          number={13}
          icon={Building2}
          iconClass="text-sky-400"
          title="Fleet Settings & Members"
        >
          <Sub>Fleet Settings</Sub>
          <Bullets>
            <li>
              <B>Your WhatsApp number</B> (top of the page, for every admin): customers WhatsApp it
              about the cars you are the contact for (section 4). Their message names the car with
              its plate and has the car&apos;s link (e.g. rent2go.my/cars/wa3301u), so you can see
              which car it is and its prices. Type it the local way (012-345 6789) or with the
              country code; it is saved as 60123456789. Only you can change it. Save it empty to
              remove it.
            </li>
            <li>
              <B>Fleet Name</B>, <B>Support Email</B>, <B>Support Phone</B> and{' '}
              <B>WhatsApp Number</B>. The fleet&apos;s WhatsApp number is for cars with no contact,
              or whose contact has no number saved, on the WhatsApp buttons and on invoices. The
              support phone is no longer printed on invoices.
            </li>
            <li>
              <B>Long-rental discounts</B>: the percentage off for rentals of 7 days or more and of
              30 days or more (BuBat Resources: 10% and 40%; Bocah Trading: 20% and 25%, as on
              Trevo). They are the fleet&apos;s defaults: a car can turn long-term bookings off or
              have its own discounts (Cars, section 4). Online and counter bookings use them; the
              car page shows the discount. 0 turns it off. Bookings already made keep their price.
            </li>
            <li>
              Only a Fleet Admin or a super admin can change Fleet Settings; Staff get a message
              saying so.
            </li>
            <li>
              You can also create a new fleet. You become its Fleet Admin, and it waits for Super
              Group approval (section 1).
            </li>
          </Bullets>
          <Sub>Members</Sub>
          <p>
            Lists the people in the selected fleet. Fleet Admins and super admins can add a member
            (search by name or email), choose <B>Fleet Admin</B> or <B>Staff</B>, change roles and
            remove members.
          </p>
          <Sub>What fleets share</Sub>
          <Bullets>
            <li>
              <B>Shared</B> with every fleet&apos;s admins: customers (details, IC and licence,
              verification) and their rental history (dates, car, return, charges; no amounts). A
              car&apos;s fleet also sees the dates of documents another fleet recorded for it (no
              cost or receipt).
            </li>
            <li>
              <B>Your fleet only</B>: bookings and their amounts, payments and receipts, sales,
              expenses and claims, car documents&apos; cost and receipts, booking records, and the
              audit log entries about them. Super admins see every fleet.
            </li>
          </Bullets>
        </Section>

        {/* 14. Governance */}
        <Section
          id="governance"
          number={14}
          icon={Shield}
          iconClass="text-amber-400"
          title="Super Group tools"
        >
          <p>
            Shown under <B>Governance</B> to super admins in the Super Group.
          </p>
          <Bullets>
            <li>
              <B>Groups</B>: approve or reject new fleets (a reason is required to reject), suspend
              a fleet that breaks the rules, and unsuspend it later.
            </li>
            <li>
              <B>Change Requests</B>: sensitive customer edits from other fleets (section 5). Check
              the old and new values, then approve (the customer record is updated) or reject with a
              reason. Other admins see their own requests under <B>My Requests</B>.
            </li>
            <li>
              <B>View As...</B>: see the panel as a customer, or as the admin of a chosen fleet, to
              check what they see. A banner shows while it is on; press <B>Exit View Mode</B> to
              stop.
            </li>
          </Bullets>
        </Section>

        {/* 15. Logs */}
        <Section
          id="logs"
          number={15}
          icon={History}
          iconClass="text-slate-300"
          title="Audit log & Upload Logs"
        >
          <p>
            Each booking&apos;s <B>Audit Log</B> is written by the system and can&apos;t be edited.
            It records who did each step and when: booking created by admin; deposit submitted,
            verified or rejected; confirmed; rental agreement signed (and whether in person at the
            counter); full payment uploaded or verified, or to pay again after a change; picked up;
            returned; cancelled; reactivated (with the reason); dates or price changed (Edit Dates,
            Change price, Extend, End early); car replaced; deposit added to credit, put on hold or
            settled; charges added or removed; payments received for charges; workshop payments
            recorded or removed; deleted; released after 48 hours; and opening the customer&apos;s
            documents. Rentals recorded at the Counter, rent payments added there and deposits
            marked refunded are logged too. Steps by the system itself show as <B>System</B>.
            Expense claims are recorded the same way (submitted, paid, changed, deleted, with the
            amount and who did it), though there is no page that lists them yet; ask the developer
            if you need that history.
          </p>
          <p>
            You see the log entries about your own fleet&apos;s bookings, cars, expenses and fleet,
            entries about customers (shared), and anything you did yourself. Super admins see all of
            it.
          </p>
          <p>
            <B>Upload Logs</B> lists file uploads from customers&apos; and admins&apos; devices (IC,
            licence, receipts), with errors, to help when someone says an upload isn&apos;t working.
            You see uploads for your fleet&apos;s bookings and uploads not tied to a booking. Filter
            by errors or successes, and clear entries older than 7 days.
          </p>
        </Section>

        {/* 16. What customers see */}
        <Section
          id="customer-view"
          number={16}
          icon={Smartphone}
          iconClass="text-pink-400"
          title="What customers see"
        >
          <p>
            The customer&apos;s side of rent2go.my, step by step, so you can guide them on WhatsApp.
            Every page below can be switched to Bahasa Melayu (section 5).
          </p>
          <Sub>Finding a car</Sub>
          <Bullets>
            <li>
              <B>Home page</B>: pick-up and return dates and <B>Find Available Cars</B>, or scroll
              through <B>Our Fleet</B>. Each car shows its price per day and its first feature on
              the photo (e.g. 7ft panel van).
            </li>
            <li>
              <B>Car page</B> (rent2go.my/cars/ and the plate without spaces, e.g.
              rent2go.my/cars/vqb5567): photos, features, the price per day with the week and month
              prices or the packages, the deposit (30%, min RM100, or the car&apos;s fixed deposit),
              and a calendar with booked days greyed out. Once they pick dates it says{' '}
              <B>Available for selected dates!</B> or <B>Not Available</B>. They also choose a{' '}
              <B>Pick-up time</B> (every half hour, 7:00am to 11:00pm); the car is due back at the
              same time on the return day, because a rental day is 24 hours. Until they choose one
              the button says <B>Choose a Pick-up Time</B>, then it shows the deposit to pay. The
              times show at checkout, on the agreement, the invoice and My Bookings. An older link
              without a time asks them to choose one first. Not signed in or not verified:{' '}
              <B>Sign in to Book</B> or <B>Verify Now</B> instead. <B>Chat on WhatsApp</B> messages
              the car&apos;s contact (section 4), and <B>Rental terms (Terma &amp; Syarat)</B> opens
              rent2go.my/terms. Sent on WhatsApp, Facebook or Telegram, the link shows the
              car&apos;s name, photo, plate and price a day (the plate link and the older id link
              alike).
            </li>
          </Bullets>
          <Sub>Booking and paying the deposit</Sub>
          <Steps>
            <li>
              <B>Review Your Booking</B>: dates, days, rental total, deposit and any credit applied.
              A van needs a valid GDL (<B>Add My GDL</B> / <B>Renew My GDL</B>), and a customer
              without bank details adds them first (<B>Add Bank Details</B>). A booking starts today
              or later and ends within 6 months.
            </li>
            <li>
              <B>Confirm Booking</B> holds the car (HOLD) while they finish.
            </li>
            <li>
              <B>Continue to Agreement</B>: they read the terms and sign (7.3).
            </li>
            <li>
              <B>Deposit Payment</B>: the fleet&apos;s bank account and DuitNow QR, the amount and
              the reference to use (section 7, Where customers pay). They transfer, upload the
              receipt (a photo or PDF up to 12MB) and press <B>Submit Deposit Payment</B>. Credit
              that covers the whole deposit needs no receipt. A fleet without an account on the site
              shows <B>WhatsApp Admin for Bank Details</B>.
            </li>
            <li>
              The confirmation page gives the booking reference, the next steps and{' '}
              <B>Print Receipt</B>. The booking waits as DEPOSIT_PAID until you verify the deposit
              (7.1).
            </li>
          </Steps>
          <p>
            If they stop halfway (e.g. waiting for your bank details), <B>Continue booking</B> in My
            Bookings takes them back to where they were, until the hold runs out.
          </p>
          <Sub>My Bookings</Sub>
          <Bullets>
            <li>
              Every booking with its status, dates and amounts. <B>Cancel</B> while it is HOLD or
              DEPOSIT_PAID (7.7).
            </li>
            <li>
              <B>Agreement</B>, <B>Invoice</B>, <B>Deposit Receipt</B> and <B>Payment Receipt</B> to
              open, print or save (section 10).
            </li>
            <li>
              Once confirmed, an upload for the full rental payment receipt (7.4). It then says it
              is waiting for you, and <B>✓ Full payment verified</B> once you have checked it.
            </li>
            <li>
              <B>Changes to your rental</B> (7.14), <B>Charges after the rental</B> with what came
              off the deposit and anything still owed (7.6), and <B>Paid to the workshop for us</B>{' '}
              (7.13).
            </li>
            <li>
              While they have the car: <B>Car documents</B>, the road tax, insurance and Puspakom
              with their files (section 4).
            </li>
          </Bullets>
          <Sub>My Profile</Sub>
          <p>
            Their details and verification status, licence expiry, GDL (needed only for vans), the
            bank account their deposit is refunded to (only staff see it), <B>Deposit Credit</B>{' '}
            with each rental company, their recent bookings, and{' '}
            <B>Update Verification Documents</B> to send a new licence, GDL or IC (section 5).
          </p>
          <Sub>Replying to enquiries</Sub>
          <p>
            Most customers ask on WhatsApp or Facebook first. Reply politely and formally (Tuan /
            Puan, a greeting and thanks), in short lines, with:
          </p>
          <Bullets>
            <li>
              The car and its prices exactly as its car page shows them (per day, week and month, or
              the packages), and the deposit: 30% (min RM100) or the car&apos;s fixed deposit,
              refunded after the return.
            </li>
            <li>
              Where to pick it up, and the licence: class D, plus a valid GDL for panel vans. The
              terms require the GDL, and without it the damage limits don&apos;t apply, so
              don&apos;t promise a van to someone without one.
            </li>
            <li>
              Dates only after checking the car page calendar: greyed-out days are booked. If
              someone else keeps that car&apos;s bookings, send the customer to them instead of
              promising a date.
            </li>
            <li>
              The car page link and rent2go.my/terms (it opens without an account), and a question
              to move on: which dates they need.
            </li>
          </Bullets>
          <p>
            When they decide, they can book on the car page themselves (sign in with Google, then{' '}
            <B>Verify Now</B>), or you book for them (sections 6 and 8): ask them to send photos of
            their IC (front and back), driving licence and GDL on WhatsApp. Check the deposit in
            your own bank app before you confirm, because a slip can be faked. Then send the
            agreement link and rent2go.my/terms together: <B>Copy Agreement + Terms Links</B> on the
            booking page copies both (7.3). For a van, the cargo size is on its car page (Features),
            so you can answer &quot;will it fit?&quot; from there.
          </p>
          <Note title="What customers don't see">
            Other customers, the admin pages, a booking&apos;s notes, records and audit log,
            expenses and Sales, and other fleets&apos; credit. A counter customer without an account
            sees nothing online: print or send them the agreement and invoice (section 10).
          </Note>
        </Section>

        {/* 17. Troubleshooting */}
        <Section
          id="help"
          number={17}
          icon={HelpCircle}
          iconClass="text-violet-400"
          title="Troubleshooting"
        >
          <div className="space-y-3">
            {[
              [
                '"Cannot confirm yet — the deposit has not been verified"',
                'Verify the deposit receipt first (7.1), or use ✓ Mark Deposit Received for cash.',
              ],
              [
                'Mark Picked Up asks why the car goes out without a signed agreement',
                'The customer hasn’t signed yet. Before the handover, press Cancel, then Copy Agreement + Terms Links on the booking page and send that message (agreement link and rent2go.my/terms together), or use Sign at Counter with the customer present (7.3). If the car is already with them, check the Picked up at time, type why and press Mark Picked Up (7.5); they can still sign afterwards.',
              ],
              [
                '"Cannot mark as Picked Up — the full rental payment (RM …) has not been verified yet"',
                'Verify the full payment receipt, upload it for the customer, or mark cash received (7.4). The deposit does not count.',
              ],
              [
                'Book for Customer: Next → Select Car stays grey',
                'The customer is not verified or their licence has expired. Verify them or update the licence expiry on Customers first (section 5). To record a rental that has already started or finished, use the Counter: it needs only a name and phone.',
              ],
              [
                'Counter: "… is already rented to … Check the dates"',
                'Another rental of that car covers some of those days, perhaps one already recorded. Open Bookings or the car’s History to check before recording it again.',
              ],
              [
                'Counter: "An upcoming booking needs a verified customer"',
                'A booking that starts later follows the online rule. Choose their verified account, or verify them in Customers first. Rentals on rent now or already back need only a name and phone.',
              ],
              [
                'Counter: "Credit needs a customer account"',
                'A customer without an account can’t hold credit. Choose their account, or record the deposit as Refunded.',
              ],
              [
                'A walk-in customer can’t sign in',
                'If you entered their email, they use Forgot password on the sign-in page. Otherwise they sign up, enter the same mobile number and confirm their IC to link the counter record (section 6). If they signed in before you added their number, they are asked for the IC on their next visit.',
              ],
              [
                'A counter booking shows no Verify button for the deposit',
                'There is no receipt to check. Press ✓ Mark Deposit Received once you have the cash (7.1).',
              ],
              [
                '"Failed to load invoice" (or agreement) messages piling up on a page left open',
                'Those pages kept reloading themselves until 25 Oct 2026; reload any invoice or agreement tab opened before then. A single message on its own usually means the connection dropped: reload the page.',
              ],
              [
                '"Those dates overlap with another booking"',
                'Another booking holds the car then. If one rental ends and the next starts on the same day, set the first booking’s return time and the next booking’s pick-up time (7.9): with both times known the day can be shared. An unpaid online checkout (Hold) frees up within 24 hours; press Cancel on it in Bookings to free the car sooner.',
              ],
              [
                'A customer asks which dates a car is free',
                'The calendar on the car page greys out and strikes through the days it is booked: every day from pick-up to return, both included, of bookings on Hold, Deposit Paid, Confirmed or Picked Up. A free day just before a booked one can’t be a pick-up day (a rental needs at least one night), and return days stop before the next booking and 6 months ahead. Customers see only the dates, not who booked.',
              ],
              [
                'A car shows booked on days nobody rented it',
                'Someone is keeping it for themselves. Search the plate in Bookings: a booking with RM0 rent and a note saying who and why (section 2, Keeping a car for yourself). If plans changed, use Edit Dates or Cancel on it to free the days.',
              ],
              [
                'Counter: "This car is marked unavailable"',
                'A New booking can’t be made on a car hidden from the website. Set Available to Yes in Cars first, or choose On rent now if the car has already gone out.',
              ],
              [
                'A cancelled or deleted booking gave the customer no credit back',
                'Only deposit money recorded as received comes back (since 21 Nov 2026, section 9). A booking marked deposit verified with no deposit payment, like Counter bookings before 10 Nov 2026, gives nothing. If the customer did pay, add it with Add Credit and attach their transfer slip.',
              ],
              [
                'A customer asks for the terms and conditions before signing up',
                'Send them rent2go.my/terms. It shows the same Terma & Syarat (Malay, with a switch to English at the top; key amounts and time limits in bold; each part A to G is a slide: swipe sideways or tap its letter, and a printed agreement shows every part), damage table, deposit refund and cancellation penalty as the rental agreement they sign, and needs no account. The footer and every car page link to it too. Where the terms say “lihat Dasar Privasi” / “see the Privacy Policy” (the documents and GPS clauses), the words open rent2go.my/privacy in a new tab, and the bottom of the page links to it too. The terms are the same for every fleet (BuBat Resources and Bocah Trading) from 17 Nov 2026. A signed agreement always shows the terms it was signed with: version 1 before 16 Nov 2026, version 2 on 16 Nov, version 3 from 17 Nov.',
              ],
              [
                'Bocah Trading asks what changed from its old terms',
                'What’s New, 17 Nov 2026, “Bocah Trading: perubahan terma sewaan”: open “Lihat perbezaan penuh” for the full list, in Malay, of what changed, what was added, what was kept and what was dropped from Bocah Trading’s Google Form contract, with the clause numbers of rent2go.my/terms.',
              ],
              [
                'A customer says they can’t book',
                'Check they are verified and their licence hasn’t expired (Customers). A panel van (commercial vehicle) also needs a GDL valid until the return date. Bookings must start today or later and end within 6 months.',
              ],
              [
                'A customer can’t upload their IC, licence or receipt',
                'The message tells them what to do. "This file couldn’t be opened from your phone": the photo or PDF is in Google Drive or Google Photos, not on the phone. Ask them to take a photo or screenshot of it and choose that. "The upload couldn’t reach our server": their internet dropped; try again. Each try is listed in Upload Logs (section 15).',
              ],
              [
                'A booking disappeared from Deposit Paid',
                'Its deposit wasn’t verified within 48 hours, so it was released (EXPIRED). Reactivate it if the dates are free (7.8).',
              ],
              [
                'A receipt or document link doesn’t open',
                'Links work for an hour. Reload the page and try again.',
              ],
              [
                '"Deduct Credit" is refused',
                'The deduction is larger than the customer’s credit with your fleet. Credit with another fleet is theirs to refund.',
              ],
              [
                'The charges are more than the deposit',
                'The rest is recorded as owed. Collect it and press Record Payment under Return & Charges (7.6).',
              ],
              [
                '"This claim is already paid and can’t be changed"',
                'Paid claims are locked. Delete the claim and submit it again with the right details (section 12).',
              ],
              [
                '"The expense date can’t be in the future"',
                'Use the date on the invoice. Claims are entered after the money is spent.',
              ],
              [
                'A charge can’t be removed',
                'A payment for charges was already recorded on the booking. Give money back with Add Credit on the customer instead.',
              ],
              [
                'Full Payment shows an amount to pay again after it was verified',
                'The rental was extended or its price went up. Only the difference is to pay; record it as usual (7.4).',
              ],
              [
                '"This car is booked from … Extend to … at the latest, or replace the car"',
                'Another booking starts then. Extend up to the day shown, or move the customer to another car with Replace car and extend that (7.14).',
              ],
              [
                '"That car is booked between … Choose another car"',
                'The replacement car has a booking in those days. Pick another car (7.14).',
              ],
              [
                '"The customer has already used the RM… credit this gave them, so it can’t be removed"',
                'The workshop payment gave them credit they have since spent. Correct it with Add Credit or Deduct Credit instead (7.13).',
              ],
              [
                '"This booking has no customer account, so the RM… left over can’t go to their credit"',
                'A counter customer without an account has no credit balance. Record at most what they owe on the booking and settle the rest with them by hand (7.13).',
              ],
            ].map(([q, a]) => (
              <div key={q} className="bg-white/5 p-3 rounded-xl border border-white/10">
                <p className="text-white text-xs font-semibold mb-1">{q}</p>
                <p className="text-xs">{a}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </AdminLayout>
  );
}
