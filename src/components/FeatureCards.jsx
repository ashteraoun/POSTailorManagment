import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, Users, ShoppingBag, Calendar, 
  Layers, TrendingUp, UserCheck, RotateCcw
} from 'lucide-react';

const FEATURES = [
  {
    id: 1, title: "Sales & Point of Sale",
    description: "Manage every customer transaction with a fast, reliable, easy-to-use POS tailored for bespoke bookings.",
    icon: CreditCard,
    tags: ["Quick Invoice Creation", "Barcode & QR Code Support", "Multiple Payment Methods", "Discounts & Promotions", "Digital & Printed Receipts", "Sales History", "Sales Returns", "Customer Billing", "GST/VAT Support", "Multi-Currency Ready"]
  },
  {
    id: 2, title: "Customer CRM",
    description: "Build stronger relationships with a centralized customer database that catalogs custom measurement logs.",
    icon: Users,
    tags: ["Customer Profiles", "Purchase History", "Contact Management", "Customer Notes", "Loyalty Tracking", "Customer Credit Management", "Repeat Customer Identification"]
  },
  {
    id: 3, title: "Online Orders",
    description: "Receive and manage custom online orders and tailor requests from your integrated web app.",
    icon: ShoppingBag,
    tags: ["Live Order Dashboard", "Payment Verification", "Order Tracking", "Customer Notifications", "Order Status Updates", "Order Search", "Delivery Tracking"]
  },
  {
    id: 4, title: "Appointment Manager",
    description: "Book, schedule, and execute fitting dates so you never miss another customer consultation.",
    icon: Calendar,
    tags: ["Measurements Booking", "Trial Sessions", "Alterations Fitting", "Consultations", "Final Deliveries", "Automatic SMS Reminders"]
  },
  {
    id: 5, title: "Inventory Control",
    description: "Track every roll of fabric, spool of thread, button, and zipper cataloged with alert thresholds.",
    icon: Layers,
    tags: ["Garments & Fabrics", "Accessories Stock", "Threads & Buttons", "Zippers & Linings", "Stock Warning Levels", "Purchase Orders", "Supplier Records"]
  },
  {
    id: 6, title: "Financials & Ledgers",
    description: "Keep complete control over your cash flow, overhead expenses, deposits, and daily sales tallies.",
    icon: TrendingUp,
    tags: ["Receipt Ledger", "Expense Tracking", "Purchase Records", "Daily Sales Reports", "Cash Flow Monitoring", "Financial History"]
  },
  {
    id: 7, title: "Employee Scheduling",
    description: "Delegate tasks to master tailors, check cashiers, and manage cross-branch access privileges.",
    icon: UserCheck,
    tags: ["Employee Records", "User Roles", "Access Permissions", "Branch Assignments", "Activity Logs"]
  }
];

function FlipCard({ feature }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = feature.icon;

  return (
    <div
      className="perspective-800 h-[320px] cursor-interactive"
      onClick={() => setFlipped(!flipped)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full"
      >
        {/* ── FRONT FACE ── */}
        <div className="backface-hidden absolute inset-0 rounded-xl bg-charcoal-card border border-charcoal-border p-6 flex flex-col hover:border-primary/30 transition-colors">
          <div className="absolute inset-1.5 border border-dashed border-primary/5 rounded-lg pointer-events-none"></div>
          
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-lg text-paper-light font-medium">{feature.title}</h3>
          </div>
          
          <p className="text-sm text-gray-muted leading-relaxed mb-6 flex-grow relative z-10">
            {feature.description}
          </p>
          
          <div className="border-t border-stitch-gray/20 pt-3 relative z-10">
            <span className="font-mono text-[10px] text-primary/60 tracking-wider uppercase flex items-center gap-1.5">
              <RotateCcw className="w-3 h-3" />
              Click to reveal {feature.tags.length} feature tags
            </span>
          </div>
        </div>

        {/* ── BACK FACE ── */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-xl bg-[#0E1116] border border-primary/30 p-6 flex flex-col overflow-y-auto">
          <div className="absolute inset-1.5 border border-dashed border-primary/15 rounded-lg pointer-events-none"></div>

          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="font-serif text-base text-primary font-medium">{feature.title}</h3>
            <span className="font-mono text-[9px] text-gray-muted flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Flip back
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 relative z-10">
            {feature.tags.map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono border border-primary/20 bg-primary/5 text-paper-light"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function FeatureCards() {
  return (
    <section id="features" className="bg-ink-dark py-24 px-6 relative">
      <div className="absolute inset-0 bg-grid-cutting opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            Tailored Modules
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            A complete suite for master ateliers.
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed">
            Every feature hand-stitched for tailoring. Click any card to flip and explore its capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: feature.id * 0.06 }}
            >
              <FlipCard feature={feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
