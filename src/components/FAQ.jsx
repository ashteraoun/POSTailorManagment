import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'Is TailorPOS suitable for small tailoring shops?',
    a: 'Yes. TailorPOS is designed for businesses of all sizes, from independent tailoring shops to enterprise-level garment manufacturers.'
  },
  {
    q: 'Can I manage online orders?',
    a: 'Yes. TailorPOS includes a dedicated Online Orders module for tracking and processing customer orders placed through your website or mobile application.'
  },
  {
    q: 'Does TailorPOS support appointments and fitting schedules?',
    a: 'Yes. The system allows you to schedule customer appointments for measurements, fittings, consultations, and deliveries.'
  },
  {
    q: 'Can multiple employees use the system simultaneously?',
    a: 'Yes. TailorPOS supports role-based user accounts, enabling cashiers, managers, accountants, and administrators to work securely within the same platform.'
  },
  {
    q: 'Can I manage multiple branches from one account?',
    a: 'The platform is designed to support multi-branch operations, allowing centralized monitoring and management across locations.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section id="faq" className="bg-ink-dark py-24 px-6 relative border-b border-charcoal-border">
      <div className="absolute inset-0 bg-grid-cutting opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            Common Inquiries
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed">
            Answers on measurement logs, user setups, branch management, and more.
          </p>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {FAQS.map((_, i) => (
            <button
              key={i}
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="cursor-interactive transition-all duration-300"
            >
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: openIdx === i ? '24px' : '8px',
                  height: '8px',
                  backgroundColor: openIdx === i ? '#C9974A' : '#262D38'
                }}
              />
            </button>
          ))}
          {openIdx !== null && (
            <span className="font-mono text-[10px] text-gray-muted ml-2">
              {openIdx + 1} of {FAQS.length}
            </span>
          )}
        </div>

        {/* Accordion Stack */}
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={i}
                animate={{
                  borderColor: isOpen ? 'rgba(201,151,74,0.3)' : 'rgba(38,45,56,1)'
                }}
                className="rounded-xl border bg-[#1A202C]/60 overflow-hidden transition-colors duration-300"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-interactive select-none"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-[10px] font-bold px-2 py-0.5 rounded shrink-0 transition-colors"
                      style={{
                        background: isOpen ? 'rgba(201,151,74,0.15)' : 'rgba(38,45,56,0.8)',
                        color: isOpen ? '#C9974A' : '#8A8F98',
                        border: `1px solid ${isOpen ? 'rgba(201,151,74,0.3)' : 'rgba(38,45,56,1)'}`
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="font-serif text-base md:text-lg transition-colors duration-200"
                      style={{ color: isOpen ? '#F5EFE2' : '#8A8F98' }}
                    >
                      {faq.q}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-1.5 rounded-lg border ml-4 shrink-0 transition-colors"
                    style={{
                      background: isOpen ? 'rgba(201,151,74,0.1)' : 'rgba(38,45,56,0.8)',
                      borderColor: isOpen ? 'rgba(201,151,74,0.3)' : 'rgba(38,45,56,1)'
                    }}
                  >
                    <Plus
                      className="w-4 h-4 transition-colors"
                      style={{ color: isOpen ? '#C9974A' : '#8A8F98' }}
                    />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-charcoal-border/30">
                        <p className="text-sm text-gray-muted leading-relaxed pl-8">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
