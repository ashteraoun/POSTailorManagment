import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { User, Calendar, Ruler, FileText, Cpu, CreditCard, Truck, Smile } from 'lucide-react';

const STEPS = [
  { name: 'Customer', icon: User, num: '01', desc: 'Client profile creation' },
  { name: 'Appointment', icon: Calendar, num: '02', desc: 'Fitting consultation' },
  { name: 'Measurements', icon: Ruler, num: '03', desc: 'Detailed custom sizing' },
  { name: 'Invoice', icon: FileText, num: '04', desc: 'Payment contract setup' },
  { name: 'Production', icon: Cpu, num: '05', desc: 'Fabric cutting & stitching' },
  { name: 'Payment', icon: CreditCard, num: '06', desc: 'Tallying ledger balance' },
  { name: 'Delivery', icon: Truck, num: '07', desc: 'Final fit and handoff' },
  { name: 'Satisfaction', icon: Smile, num: '08', desc: 'Loyalty journal entry' }
];

function WorkflowNode({ step, index, total, progress }) {
  const threshold = index / (total - 1);
  const isActive = progress >= threshold - 0.02;
  const Icon = step.icon;

  return (
    <div className="flex flex-col items-center text-center group relative">
      {/* Node circle */}
      <motion.div
        animate={{
          borderColor: isActive ? '#C9974A' : '#262D38',
          backgroundColor: isActive ? 'rgba(201,151,74,0.12)' : 'transparent',
          boxShadow: isActive ? '0 0 18px 4px rgba(201,151,74,0.2)' : 'none'
        }}
        transition={{ duration: 0.4 }}
        className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border-2 flex items-center justify-center z-10 cursor-interactive"
      >
        {/* Dashed inner ring */}
        <motion.div
          animate={{ rotate: isActive ? 45 : 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-1.5 border border-dashed rounded-full"
          style={{ borderColor: isActive ? 'rgba(201,151,74,0.5)' : 'rgba(38,45,56,0.8)' }}
        />

        <Icon
          className="w-5 h-5 md:w-6 md:h-6 relative z-10 transition-colors duration-400"
          style={{ color: isActive ? '#C9974A' : '#8A8F98' }}
        />

        {/* Step badge */}
        <span
          className="absolute -top-1 -right-1 font-mono text-[9px] px-1.5 py-0.5 rounded border font-bold transition-all duration-300"
          style={{
            background: isActive ? '#C9974A' : '#1A202C',
            color: isActive ? '#12161C' : '#8A8F98',
            borderColor: isActive ? '#C9974A' : '#262D38'
          }}
        >
          {step.num}
        </span>
      </motion.div>

      {/* Label */}
      <motion.h3
        animate={{ color: isActive ? '#F5EFE2' : '#8A8F98', scale: isActive ? 1.05 : 1 }}
        transition={{ duration: 0.3 }}
        className="font-serif text-xs md:text-sm font-medium mt-4 mb-1"
      >
        {step.name}
      </motion.h3>
      <p className="text-[9px] md:text-[10px] text-gray-muted font-mono max-w-[90px] leading-relaxed opacity-70">
        {step.desc}
      </p>
    </div>
  );
}

export default function ConnectedWorkflow() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  // Map scroll progress to 0–1 within the section
  const progress = useTransform(scrollYProgress, [0.1, 0.7], [0, 1]);
  const [progressVal, setProgressVal] = React.useState(0);

  React.useEffect(() => {
    const unsub = progress.on('change', (v) => setProgressVal(v));
    return unsub;
  }, [progress]);

  // Thread fill width (desktop) or height (mobile)
  const threadWidthPct = `${Math.min(progressVal * 100, 100)}%`;

  return (
    <section ref={sectionRef} className="bg-ink-dark py-24 px-6 relative border-t border-charcoal-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-cutting opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            Connected Pipeline
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            The Bespoke Operational Cycle
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed font-sans">
            Scroll to watch the thread stitch through every stage — from first contact to final delivery.
          </p>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:block relative">
          {/* Background track (full width) */}
          <div className="absolute top-8 left-[40px] right-[40px] h-0.5 bg-charcoal-border z-0" />
          {/* Animated filled track */}
          <div
            className="absolute top-8 left-[40px] h-0.5 z-0 transition-none"
            style={{
              width: threadWidthPct,
              background: 'linear-gradient(90deg, #C9974A, #F5EFE2, #C9974A)',
              boxShadow: '0 0 8px 2px rgba(201,151,74,0.4)',
              transition: 'width 0.1s ease-out'
            }}
          />

          <div className="grid grid-cols-8 gap-2 relative z-10">
            {STEPS.map((step, i) => (
              <WorkflowNode
                key={i}
                step={step}
                index={i}
                total={STEPS.length}
                progress={progressVal}
              />
            ))}
          </div>
        </div>

        {/* Mobile layout — vertical */}
        <div className="lg:hidden relative pl-10">
          {/* Vertical track */}
          <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-charcoal-border" />
          <div
            className="absolute left-3.5 top-0 w-0.5 transition-none"
            style={{
              height: threadWidthPct,
              background: 'linear-gradient(180deg, #C9974A, #F5EFE2, #C9974A)',
              boxShadow: '0 0 6px 2px rgba(201,151,74,0.35)',
              transition: 'height 0.1s ease-out'
            }}
          />

          <div className="flex flex-col gap-8 relative z-10">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const threshold = i / (STEPS.length - 1);
              const isActive = progressVal >= threshold - 0.02;
              return (
                <div key={i} className="flex items-center gap-5">
                  <motion.div
                    animate={{
                      borderColor: isActive ? '#C9974A' : '#262D38',
                      backgroundColor: isActive ? 'rgba(201,151,74,0.12)' : 'transparent',
                      boxShadow: isActive ? '0 0 12px 3px rgba(201,151,74,0.2)' : 'none'
                    }}
                    className="w-12 h-12 rounded-full border-2 flex items-center justify-center shrink-0"
                  >
                    <Icon className="w-5 h-5" style={{ color: isActive ? '#C9974A' : '#8A8F98' }} />
                  </motion.div>
                  <div>
                    <motion.h3
                      animate={{ color: isActive ? '#F5EFE2' : '#8A8F98' }}
                      className="font-serif text-sm font-medium"
                    >
                      {step.name}
                    </motion.h3>
                    <p className="text-[10px] text-gray-muted font-mono">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
