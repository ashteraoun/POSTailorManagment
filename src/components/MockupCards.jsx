import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, FileText, LayoutDashboard, Menu, 
  TrendingUp, Users, Calendar, Package,
  CreditCard, ArrowUpRight, Clock, MapPin
} from 'lucide-react';

/* ─── Shared chrome bar for every mock card ─── */
function ChromeBar({ title }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 bg-[#0B0D11] rounded-t-lg border-b border-charcoal-border">
      <div className="flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-accent-red/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-primary/60"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/50"></span>
      </div>
      <span className="font-mono text-[9px] text-gray-muted/70 tracking-widest uppercase">{title}</span>
      <div className="w-10"></div>
    </div>
  );
}

/* ─── 1. Product Catalog Mock ─── */
export function ProductCatalogMock({ compact = false }) {
  const products = [
    { name: 'Classic Suit', price: 'USD 150.00', qty: 24, icon: ShoppingBag },
    { name: 'Formal Shirt', price: 'USD 45.00', qty: 68, icon: ShoppingBag },
    { name: 'Silk Tie', price: 'USD 28.00', qty: 120, icon: Package },
    { name: 'Wool Trousers', price: 'USD 85.00', qty: 31, icon: ShoppingBag },
  ];

  return (
    <div className="w-full">
      <ChromeBar title="Product Catalog" />
      <div className="bg-charcoal-card p-3 rounded-b-lg space-y-2">
        {/* Header row */}
        <div className="flex items-center justify-between text-[9px] font-mono text-gray-muted/60 uppercase tracking-wider px-1 pb-1 border-b border-charcoal-border/50">
          <span>Item</span>
          <div className="flex gap-6">
            <span>Stock</span>
            <span>Price</span>
          </div>
        </div>
        {products.slice(0, compact ? 3 : 4).map((p, i) => {
          const Icon = p.icon;
          return (
            <div key={i} className="flex items-center justify-between py-1.5 px-1 rounded hover:bg-ink-dark/50 transition-colors">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
                  <Icon className="w-3 h-3 text-primary" />
                </div>
                <span className="text-[11px] text-paper-light font-medium">{p.name}</span>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-[10px] text-gray-muted font-mono w-6 text-right">{p.qty}</span>
                <span className="text-[10px] text-primary font-mono font-semibold w-[72px] text-right">{p.price}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 2. Invoice Totals Mock ─── */
export function InvoiceTotalsMock({ compact = false }) {
  const lines = [
    { label: 'Classic Suit × 1', amount: '150.00' },
    { label: 'Formal Shirt × 2', amount: '90.00' },
    { label: 'Alteration Service', amount: '35.00' },
  ];

  return (
    <div className="w-full">
      <ChromeBar title="Invoice #INV-00042" />
      <div className="bg-charcoal-card p-3 rounded-b-lg space-y-2">
        {/* Customer row */}
        <div className="flex items-center gap-2 pb-2 border-b border-charcoal-border/40">
          <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
            <Users className="w-3.5 h-3.5 text-primary" />
          </div>
          <div>
            <p className="text-[11px] text-paper-light font-medium">Mrs. Anwar</p>
            <p className="text-[9px] text-gray-muted font-mono">Branch 2 · Fitting Client</p>
          </div>
        </div>

        {/* Line items */}
        {lines.map((l, i) => (
          <div key={i} className="flex items-center justify-between py-1 px-1">
            <span className="text-[10px] text-gray-muted">{l.label}</span>
            <span className="text-[10px] text-paper-light font-mono">${l.amount}</span>
          </div>
        ))}

        {/* Totals */}
        <div className="border-t border-dashed border-primary/30 pt-2 mt-1 space-y-1">
          <div className="flex justify-between px-1">
            <span className="text-[10px] text-gray-muted">Subtotal</span>
            <span className="text-[10px] text-paper-light font-mono">$275.00</span>
          </div>
          <div className="flex justify-between px-1">
            <span className="text-[10px] text-gray-muted">Tax (5%)</span>
            <span className="text-[10px] text-paper-light font-mono">$13.75</span>
          </div>
          <div className="flex justify-between px-1 pt-1 border-t border-charcoal-border/50">
            <span className="text-[11px] text-primary font-bold">Total Due</span>
            <span className="text-[11px] text-primary font-mono font-bold">$288.75</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 3. Dashboard Overview Mock ─── */
export function DashboardOverviewMock({ compact = false }) {
  const stats = [
    { label: "Today's Orders", value: '128', change: '+18', icon: ShoppingBag, positive: true },
    { label: 'Revenue', value: '$4,230', change: '+12%', icon: TrendingUp, positive: true },
    { label: 'Appointments', value: '7', change: '2 pending', icon: Calendar, positive: false },
  ];

  return (
    <div className="w-full">
      <ChromeBar title="Dashboard Overview" />
      <div className="bg-charcoal-card p-3 rounded-b-lg space-y-3">
        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-2">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="bg-ink-dark/60 rounded-lg p-2 text-center">
                <Icon className="w-3.5 h-3.5 text-primary mx-auto mb-1" />
                <p className="text-[13px] text-paper-light font-bold font-mono">{s.value}</p>
                <p className="text-[8px] text-gray-muted mt-0.5">{s.label}</p>
                <p className={`text-[8px] font-mono mt-0.5 ${s.positive ? 'text-green-400' : 'text-primary'}`}>
                  {s.change}
                </p>
              </div>
            );
          })}
        </div>

        {/* Next appointment bar */}
        <div className="bg-ink-dark/40 rounded-lg px-3 py-2 flex items-center gap-2 border border-charcoal-border/40">
          <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
          <div>
            <p className="text-[10px] text-paper-light font-medium">Next: Fitting — Mrs. Anwar, 4:30 PM</p>
            <p className="text-[8px] text-gray-muted font-mono flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" /> Branch 2
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── 4. Navigation Sidebar Mock ─── */
export function NavigationMock({ compact = false }) {
  const navItems = [
    { name: 'Invoice', icon: FileText, active: true },
    { name: 'Sales List', icon: CreditCard, active: false },
    { name: 'Customers', icon: Users, active: false },
    { name: 'Appointments', icon: Calendar, active: false },
    { name: 'Products', icon: Package, active: false },
    { name: 'Ledger', icon: TrendingUp, active: false },
  ];

  return (
    <div className="w-full">
      <ChromeBar title="Navigation" />
      <div className="bg-charcoal-card p-2 rounded-b-lg space-y-0.5">
        {navItems.slice(0, compact ? 4 : 6).map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-[11px] transition-colors ${
                item.active
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-gray-muted hover:bg-ink-dark/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="font-medium">{item.name}</span>
              {item.active && (
                <ArrowUpRight className="w-3 h-3 ml-auto text-primary/60" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 5. Appointment Schedule Mock ─── */
export function AppointmentsMock() {
  const appointments = [
    { time: '10:00 AM', client: 'Mr. Khalid', type: 'Measurement', status: 'Confirmed' },
    { time: '2:30 PM', client: 'Ms. Fatima', type: 'Trial Fitting', status: 'Pending' },
    { time: '4:30 PM', client: 'Mrs. Anwar', type: 'Final Fitting', status: 'Confirmed' },
  ];

  return (
    <div className="w-full">
      <ChromeBar title="Today's Appointments" />
      <div className="bg-charcoal-card p-3 rounded-b-lg space-y-2">
        {appointments.map((a, i) => (
          <div key={i} className="flex items-center justify-between py-1.5 px-2 rounded bg-ink-dark/40 border border-charcoal-border/30">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-primary w-14">{a.time}</span>
              <div>
                <p className="text-[10px] text-paper-light font-medium">{a.client}</p>
                <p className="text-[8px] text-gray-muted">{a.type}</p>
              </div>
            </div>
            <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full ${
              a.status === 'Confirmed' 
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-primary/10 text-primary border border-primary/20'
            }`}>
              {a.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── 6. CRM Customer Profile Mock ─── */
export function CustomerProfileMock() {
  return (
    <div className="w-full">
      <ChromeBar title="Customer Profile" />
      <div className="bg-charcoal-card p-3 rounded-b-lg">
        <div className="flex items-center gap-3 pb-3 border-b border-charcoal-border/40">
          <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-serif font-bold text-sm">
            MA
          </div>
          <div>
            <p className="text-[12px] text-paper-light font-medium">Mrs. Anwar</p>
            <p className="text-[9px] text-gray-muted font-mono">Loyalty Tier: Gold · 14 orders</p>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-muted">Chest</span>
            <span className="text-paper-light font-mono">38"</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-muted">Waist</span>
            <span className="text-paper-light font-mono">32"</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-muted">Shoulder</span>
            <span className="text-paper-light font-mono">17.5"</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-gray-muted">Sleeve</span>
            <span className="text-paper-light font-mono">24"</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Tiltable Wrapper for All Mockup Cards ─── */
export function MockupCardWrapper({ children, label }) {
  const cardRef = React.useRef(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = -((e.clientY - cy) / rect.height) * 3;
    const y = ((e.clientX - cx) / rect.width) * 3;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ y: -6, boxShadow: '0 12px 30px -10px rgba(201,151,74,0.25)' }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className="rounded-xl border border-charcoal-border bg-charcoal-card/60 overflow-hidden cursor-pointer select-none flex-shrink-0"
    >
      {children}
      {label && (
        <div className="px-3 py-2 border-t border-charcoal-border/40 bg-ink-dark/40">
          <span className="font-mono text-[9px] text-primary/70 tracking-widest uppercase">{label}</span>
        </div>
      )}
    </motion.div>
  );
}

/* ─── Infinite Marquee of Mockup Cards ─── */
export function MockupMarquee() {
  const cards = [
    { Component: ProductCatalogMock, label: 'Product Catalog' },
    { Component: InvoiceTotalsMock, label: 'Invoice Totals' },
    { Component: DashboardOverviewMock, label: 'Dashboard Overview' },
    { Component: NavigationMock, label: 'App Navigation' },
    { Component: AppointmentsMock, label: 'Appointments' },
    { Component: CustomerProfileMock, label: 'Customer CRM' },
  ];

  // Duplicate cards for seamless loop
  const allCards = [...cards, ...cards];

  return (
    <section className="bg-ink-dark py-20 px-0 relative border-t border-charcoal-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-cutting opacity-15 pointer-events-none"></div>

      <div className="text-center max-w-2xl mx-auto mb-12 px-6 relative z-10">
        <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
          Live Interface Preview
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
          See TailorPOS in Action
        </h2>
        <p className="text-sm text-gray-muted leading-relaxed">
          Every screen is crafted for the tailor's workflow. Hover any card to pause and inspect.
        </p>
      </div>

      {/* Infinite horizontal marquee */}
      <div className="group relative z-10">
        <div 
          className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused] w-max"
          style={{ animation: 'marquee 40s linear infinite' }}
        >
          {allCards.map((card, idx) => {
            const Card = card.Component;
            return (
              <MockupCardWrapper key={idx} label={card.label}>
                <div className="w-[280px]">
                  <Card compact />
                </div>
              </MockupCardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
