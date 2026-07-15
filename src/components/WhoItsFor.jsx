import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Check, Scissors } from 'lucide-react';

const BUSINESS_TYPES = [
  {
    name: 'Tailoring Shops',
    relevant: ['Business Management', 'Sales Management']
  },
  {
    name: 'Fashion Boutiques',
    relevant: ['Sales Management', 'Online Business']
  },
  {
    name: 'Custom Suit Makers',
    relevant: ['Business Management', 'Administration']
  },
  {
    name: "Ladies' Boutiques",
    relevant: ['Sales Management', 'Online Business']
  },
  {
    name: 'Alteration Centers',
    relevant: ['Sales Management', 'Administration']
  },
  {
    name: 'Uniform Manufacturers',
    relevant: ['Business Management', 'Administration']
  },
  {
    name: 'Garment Workshops',
    relevant: ['Administration', 'Business Management']
  },
  {
    name: 'Fashion Designers',
    relevant: ['Online Business', 'Sales Management']
  },
  {
    name: 'Textile Retailers',
    relevant: ['Sales Management', 'Administration']
  },
  {
    name: 'Multi-Branch Chains',
    relevant: ['Business Management', 'Online Business']
  }
];

const DEPARTMENTS = [
  {
    name: 'Business Management',
    bullets: [
      'Multi-branch analytics dashboard',
      'Role-based secure staff logins',
      'Cloud backups & device history logs'
    ]
  },
  {
    name: 'Sales Management',
    bullets: [
      'Stitched invoicing in under 10s',
      'Supports deposits, balances, & splits',
      'Barcode printing & QR scanner ready'
    ]
  },
  {
    name: 'Online Business',
    bullets: [
      'Direct appointment booking portal',
      'Web orders dashboard integration',
      'SMS/WhatsApp fitting alerts'
    ]
  },
  {
    name: 'Administration',
    bullets: [
      'Double-entry bookkeeping ledgers',
      'Overhead utility expense tracker',
      'Material stock alerts & purchasing'
    ]
  }
];

/* Magnetic chip — moves slightly toward cursor */
function MagneticChip({ label, isSelected, isHighlighted, onClick }) {
  const chipRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!chipRef.current) return;
    const rect = chipRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    setOffset({ x: dx * 6, y: dy * 4 });
  };

  return (
    <motion.button
      ref={chipRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      onClick={onClick}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`px-4 py-2.5 rounded-lg border font-mono text-xs flex items-center gap-2 select-none cursor-interactive transition-colors duration-200 ${
        isSelected
          ? 'bg-primary text-ink-dark border-primary font-bold'
          : isHighlighted
          ? 'bg-primary/10 text-primary border-primary/30'
          : 'bg-charcoal-card/60 text-paper-light border-charcoal-border hover:border-primary/30 hover:bg-primary/5'
      }`}
    >
      <Scissors className="w-3 h-3 rotate-45 shrink-0" />
      {label}
    </motion.button>
  );
}

export default function WhoItsFor() {
  const [selected, setSelected] = useState(null);

  const activeRelevant = selected
    ? BUSINESS_TYPES.find((b) => b.name === selected)?.relevant || []
    : [];

  const handleChipClick = (name) => {
    setSelected(selected === name ? null : name);
  };

  return (
    <section className="bg-ink-dark py-24 px-6 relative border-t border-charcoal-border">
      <div className="absolute inset-0 bg-grid-cutting opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">

        {/* Left: Magnetic Chip Cloud */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
              Industry Verticals
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
              Fit for every style of apparel house.
            </h2>
            <p className="text-sm text-gray-muted leading-relaxed max-w-lg">
              TailorPOS adapts to any apparel workspace. Click a business type to highlight the features most relevant to it.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-2">
            {BUSINESS_TYPES.map((b) => (
              <MagneticChip
                key={b.name}
                label={b.name}
                isSelected={selected === b.name}
                isHighlighted={false}
                onClick={() => handleChipClick(b.name)}
              />
            ))}
          </div>

          {selected && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-primary font-mono"
            >
              ↓ Highlighted departments are most relevant to <strong>{selected}</strong>
            </motion.p>
          )}
        </div>

        {/* Right: Department features — filter-highlighted */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {DEPARTMENTS.map((dept) => {
            const isHighlighted = activeRelevant.includes(dept.name);
            return (
              <motion.div
                key={dept.name}
                animate={{
                  borderColor: isHighlighted ? 'rgba(201,151,74,0.45)' : 'rgba(38,45,56,1)',
                  backgroundColor: isHighlighted ? 'rgba(201,151,74,0.05)' : 'rgba(26,32,44,0.4)',
                  scale: isHighlighted ? 1.02 : 1
                }}
                transition={{ duration: 0.3 }}
                className="p-5 rounded-xl border relative"
              >
                <div className="absolute inset-1 border border-dashed rounded-lg pointer-events-none"
                  style={{ borderColor: isHighlighted ? 'rgba(201,151,74,0.15)' : 'rgba(38,45,56,0.5)' }}
                />

                <h3 className="font-serif text-base font-semibold mb-3 relative z-10"
                  style={{ color: isHighlighted ? '#C9974A' : '#F5EFE2' }}>
                  {dept.name}
                  {isHighlighted && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="ml-2 text-[9px] font-mono bg-primary/15 text-primary px-1.5 py-0.5 rounded"
                    >
                      RELEVANT
                    </motion.span>
                  )}
                </h3>

                <ul className="flex flex-col gap-2 relative z-10">
                  {dept.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-muted leading-normal">
                      <Check className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: isHighlighted ? '#C9974A' : '#A63D40' }} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
