import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowUpRight, Server, Monitor, Settings } from 'lucide-react';

const GROUPS = [
  {
    key: 'main',
    title: 'MAIN',
    icon: Server,
    description: 'Core transactional workspaces for daily floor sales.',
    modules: [
      { name: 'Invoice', desc: 'Bespoke order billing, custom payments, receipt layout, tax calculations.' },
      { name: 'Sales List', desc: 'Audit completed orders, search customer logs, reprint receipts, date filtering.' },
      { name: 'Sales Return', desc: 'Handle material returns, coordinate refunds, update inventory levels.' },
      { name: 'Status Screen', desc: 'Real-time dashboard showing active sewing queues, cash registers, and warnings.' },
    ]
  },
  {
    key: 'frontend',
    title: 'FRONT END',
    icon: Monitor,
    description: 'Customer-facing digital services and appointments.',
    modules: [
      { name: 'Online Customers', desc: 'Web registration data, fit history, client profiles, and active cart audits.' },
      { name: 'Online Orders', desc: 'Monitor e-commerce commissions, verify web payments, auto-print shop tickets.' },
      { name: 'Appointments', desc: 'Coordinate bookings for measurements, fitting trials, and pickup dates.' },
      { name: 'Messages', desc: 'Centralized client communication chat for custom styling updates and support.' },
      { name: 'Pages', desc: 'Adjust content details on your public salon page, promotions, and services.' },
    ]
  },
  {
    key: 'manage',
    title: 'MANAGE',
    icon: Settings,
    description: 'Back-office administration, catalogs, and analytics.',
    modules: [
      { name: 'Customers', desc: 'Bespoke database with historical sizing timelines and credit limits.' },
      { name: 'Receipts', desc: 'Record overhead inflows, split ledger payments, reconcile registers.' },
      { name: 'Ledger', desc: 'Double-entry books, balance sheets, and deep tax auditing reports.' },
      { name: 'Expense', desc: 'Track boutique lease, utility bills, materials sourcing, and salary payouts.' },
      { name: 'Products', desc: 'Service catalog creator, pricing layers, and inventory integrations.' },
      { name: 'Purchase', desc: 'Generate supplier POs, record fabric arrivals, restock zipper boxes.' },
      { name: 'Staff', desc: 'Profiles, shifts log, and customized system operational access limits.' },
    ]
  }
];

export default function ModuleCards() {
  const [activeTab, setActiveTab] = useState('main');
  const [hoveredModule, setHoveredModule] = useState(null);

  const activeGroup = GROUPS.find((g) => g.key === activeTab);

  return (
    <section id="modules" className="bg-[#12161C] py-24 px-6 relative border-t border-charcoal-border">
      <div className="absolute top-0 left-0 right-0 h-4 bg-tape-ticks opacity-10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            System Architecture
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            A layout built for every floor role.
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed max-w-xl mx-auto">
            Explore the structural architecture matching TailorPOS's dashboard navigation. Click tabs to switch between module groups.
          </p>

          {/* Role Access Badge */}
          <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-lg bg-charcoal-card/80 border border-stitch-gray/30 text-xs font-mono text-gray-muted">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>
              Role-Based View: <strong className="text-paper-light font-medium">Cashier, Branch Manager, Accountant, Administrator</strong> only see modules mapped to their access level.
            </span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 mb-10">
          {GROUPS.map((group) => {
            const Icon = group.icon;
            const isActive = activeTab === group.key;
            return (
              <button
                key={group.key}
                onClick={() => { setActiveTab(group.key); setHoveredModule(null); }}
                className={`px-5 py-2.5 rounded-lg font-mono text-xs tracking-wider flex items-center gap-2 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-primary text-ink-dark border-primary font-bold shadow-lg shadow-primary/10'
                    : 'bg-charcoal-card/50 text-gray-muted border-charcoal-border hover:border-primary/30 hover:text-paper-light'
                }`}
              >
                <Icon className="w-4 h-4" />
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Content Area: modules grid + detail panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[400px]">
          
          {/* Left: Module list */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {activeGroup.modules.map((mod, i) => (
                  <motion.div
                    key={mod.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onMouseEnter={() => setHoveredModule(mod)}
                    onMouseLeave={() => setHoveredModule(null)}
                    className={`p-4 rounded-lg border cursor-interactive transition-all duration-200 group/item ${
                      hoveredModule?.name === mod.name
                        ? 'bg-charcoal-card border-primary/30 shadow-lg shadow-primary/5'
                        : 'bg-ink-dark/60 border-charcoal-border hover:border-charcoal-border'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-sm font-medium text-paper-light group-hover/item:text-primary transition-colors">
                        {mod.name}
                      </span>
                      <ArrowUpRight className={`w-3.5 h-3.5 transition-all ${
                        hoveredModule?.name === mod.name ? 'text-primary opacity-100' : 'text-gray-muted opacity-0'
                      }`} />
                    </div>
                    <span className="text-[11px] leading-relaxed text-gray-muted line-clamp-2 mt-1 block">
                      {mod.desc}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Live Detail Panel */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-xl border border-charcoal-border bg-charcoal-card/60 p-6 min-h-[300px] flex flex-col justify-center relative">
              <div className="absolute inset-1.5 border border-dashed border-primary/8 rounded-lg pointer-events-none"></div>

              <AnimatePresence mode="wait">
                {hoveredModule ? (
                  <motion.div
                    key={hoveredModule.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-10"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                      <span className="font-mono text-[10px] text-primary uppercase tracking-widest">
                        {activeGroup.title} MODULE
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-paper-light font-medium mb-3">
                      {hoveredModule.name}
                    </h3>
                    <p className="text-sm text-gray-muted leading-relaxed">
                      {hoveredModule.desc}
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-[10px] font-mono text-primary/50">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Access depends on assigned user role
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center relative z-10"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/5 border border-primary/15 mx-auto mb-4 flex items-center justify-center">
                      {(() => { const Icon = activeGroup.icon; return <Icon className="w-6 h-6 text-primary/40" />; })()}
                    </div>
                    <p className="text-sm text-gray-muted">
                      Hover a module card to preview its details here.
                    </p>
                    <p className="text-[10px] text-gray-muted/50 font-mono mt-2">
                      {activeGroup.modules.length} modules in {activeGroup.title}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
