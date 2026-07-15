import React from 'react';
import { Scissors } from 'lucide-react';

export default function BenefitsStrip() {
  const benefits = [
    "Reduce paperwork",
    "Improve customer satisfaction",
    "Increase operational efficiency",
    "Speed up billing",
    "Organize customer records",
    "Monitor business performance",
    "Improve inventory control",
    "Simplify financial management",
    "Reduce human errors",
    "Real-time business data"
  ];

  return (
    <section className="bg-ink-dark py-12 px-6 border-t border-b border-charcoal-border relative overflow-hidden">
      
      {/* Tape ticks top/bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-tape-ticks opacity-10"></div>
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-tape-ticks opacity-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-center">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-2.5 justify-center md:justify-start"
            >
              <div className="p-1 rounded bg-primary/10 border border-primary/20 shrink-0">
                <Scissors className="w-3.5 h-3.5 text-primary rotate-45" />
              </div>
              <span className="font-mono text-[11px] font-semibold text-paper-light tracking-wide whitespace-nowrap uppercase">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
