import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import { Check, Star, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const PLANS = [
  {
    name: 'Starter',
    desc: 'For single-location tailors just getting their footing.',
    monthly: 29,
    annual: 23,
    features: [
      'POS & Invoicing',
      'Customer Profiles',
      'Basic Inventory Tracking',
      '1 Active Branch',
      'Standard Email Support'
    ],
    cta: 'Start Free Trial',
    popular: false
  },
  {
    name: 'Professional',
    desc: 'For growing boutiques, designers, and alterations teams.',
    monthly: 79,
    annual: 63,
    features: [
      'Everything in Starter',
      'Online Bookings & Fittings',
      'E-Commerce Orders Module',
      'Loyalty Tracking & CRM',
      'Double-entry Financial Ledger',
      'Up to 5 Active Branches',
      'Priority Support Line'
    ],
    cta: 'Request a Demo',
    popular: true
  },
  {
    name: 'Enterprise',
    desc: 'For franchise networks and multi-state uniform factories.',
    monthly: 199,
    annual: 159,
    features: [
      'Everything in Professional',
      'Unlimited Branches',
      'Custom Roles & Permissions',
      'Dedicated Account Lead',
      'TailorPOS API & Integrations',
      'SLA-Backed Phone Support',
      'Custom Multi-Store Reports'
    ],
    cta: 'Contact Sales',
    popular: false
  }
];

/* Animated number that counts to a new value when changed */
function AnimatedPrice({ value }) {
  const spring = useSpring(value, { stiffness: 120, damping: 20 });
  const display = useTransform(spring, (v) => Math.round(v));
  const [displayVal, setDisplayVal] = React.useState(value);

  React.useEffect(() => {
    spring.set(value);
    const unsub = display.on('change', setDisplayVal);
    return unsub;
  }, [value]);

  return (
    <span className="tabular-nums font-serif text-5xl font-bold tracking-tight text-paper-light">
      {displayVal}
    </span>
  );
}

function PricingCard({ plan, billing, idx }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const price = billing === 'monthly' ? plan.monthly : plan.annual;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = -((e.clientY - rect.top - rect.height / 2) / rect.height) * 5;
    const y = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 5;
    setTilt({ x, y });
  };

  const handleCtaClick = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#C9974A', '#F5EFE2']
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      animate={{ rotateX: tilt.x, rotateY: tilt.y, y: 0 }}
      whileHover={{ y: -8 }}
      style={{ transformStyle: 'preserve-3d', perspective: 800 }}
      className={`rounded-xl border p-8 flex flex-col justify-between relative group cursor-interactive transition-colors duration-300 ${
        plan.popular
          ? 'border-primary/60 bg-charcoal-card lg:scale-[1.03]'
          : 'border-charcoal-border bg-charcoal-card/60 hover:border-primary/25'
      }`}
    >
      {/* Persistent glow for popular card */}
      {plan.popular && (
        <>
          <motion.div
            animate={{ opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{ boxShadow: '0 0 40px 8px rgba(201,151,74,0.15), inset 0 0 40px 0 rgba(201,151,74,0.04)' }}
          />
          <motion.div
            animate={{ opacity: [0.08, 0.18, 0.08] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute inset-1 rounded-xl border border-primary/30 pointer-events-none"
          />
        </>
      )}

      {/* Stitch interior */}
      <div className="absolute inset-1.5 border border-dashed border-primary/5 group-hover:border-primary/15 rounded-lg pointer-events-none transition-colors" />

      {/* Popular badge */}
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-ink-dark text-[10px] font-mono font-bold tracking-widest px-4 py-1.5 rounded-full flex items-center gap-1.5 z-10">
          <Star className="w-3 h-3 fill-ink-dark" />
          MOST POPULAR
        </div>
      )}

      <div className="relative z-10">
        <h3 className="font-serif text-xl font-medium text-paper-light mb-1.5">{plan.name}</h3>
        <p className="text-xs text-gray-muted leading-relaxed mb-6 h-10">{plan.desc}</p>

        {/* Animated price display */}
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-primary font-serif text-2xl font-bold">$</span>
          <AnimatedPrice value={price} />
          <span className="text-gray-muted text-xs font-mono ml-1.5">/ mo</span>
        </div>

        {/* Annual savings badge */}
        <AnimatePresence>
          {billing === 'annual' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <span className="text-[10px] font-mono bg-accent-red/10 text-accent-red border border-accent-red/20 px-2 py-1 rounded-full">
                Save ${(plan.monthly - plan.annual) * 12}/yr billed annually
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {billing !== 'annual' && <div className="mb-6" />}

        <div className="border-t border-stitch-gray/20 mb-5" />

        <ul className="flex flex-col gap-3 mb-8">
          {plan.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs text-gray-muted">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={handleCtaClick}
        className={`w-full py-3.5 font-mono text-xs tracking-wider rounded-md font-bold transition-all flex items-center justify-center gap-2 cursor-interactive relative z-10 ${
          plan.popular
            ? 'bg-primary text-ink-dark hover:bg-primary-dark active:scale-95'
            : 'bg-transparent text-paper-light border border-stitch-gray hover:border-primary/40 hover:bg-primary/5'
        }`}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

export default function PricingCards() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="packages" className="bg-[#0E1116] py-24 px-6 relative border-t border-b border-charcoal-border">
      <div className="absolute inset-0 bg-grid-cutting opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            Bespoke Pricing
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            Select a plan that fits.
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed mb-10">
            Choose the workspace scale that matches your boutique. Upgrade as you grow.
          </p>

          {/* Animated billing toggle */}
          <div className="inline-flex items-center gap-3 bg-charcoal-card p-1.5 rounded-lg border border-charcoal-border">
            {['monthly', 'annual'].map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded text-xs font-mono tracking-wider transition-all cursor-interactive relative ${
                  billing === b
                    ? 'bg-primary text-ink-dark font-bold shadow'
                    : 'text-gray-muted hover:text-paper-light'
                }`}
              >
                {b.toUpperCase()}
                {b === 'annual' && (
                  <span className="ml-2 text-[9px] bg-accent-red text-paper-light px-1.5 py-0.5 rounded-full font-bold">
                    20% OFF
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} billing={billing} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
