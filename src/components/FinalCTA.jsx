import React from 'react';
import { ArrowRight, Scissors } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalCTA() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.75 },
      colors: ['#C9974A', '#F5EFE2', '#A63D40']
    });
  };

  const handleDemoClick = () => {
    triggerConfetti();
    const el = document.getElementById('faq');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrialClick = () => {
    triggerConfetti();
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-ink-dark py-32 px-6 relative overflow-hidden text-center border-t border-charcoal-border">
      
      {/* Decorative background mesh and glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>
      
      <div className="absolute inset-0 bg-grid-cutting opacity-20 pointer-events-none"></div>
      
      {/* Tape ticks indicator at the bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-tape-ticks opacity-10"></div>

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
        
        {/* Needle/Scissors floating top icon */}
        <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-8 relative animate-bounce">
          <Scissors className="w-6 h-6 text-primary rotate-45" />
          <div className="absolute inset-1 border border-dashed border-primary/40 rounded-full animate-spin-slow"></div>
        </div>

        {/* Headline */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-paper-light font-medium tracking-tight mb-6 max-w-2xl leading-tight">
          Fit your business into one platform.
        </h2>

        {/* Subline */}
        <p className="text-gray-muted text-sm md:text-base max-w-lg mb-10 leading-relaxed font-sans">
          Digitize measurements, schedule bookings, invoice sales, and control multi-store inventories from a single hand-crafted dashboard.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleTrialClick}
            className="px-8 py-4 bg-primary hover:bg-primary-dark text-ink-dark font-mono text-sm tracking-wider font-bold rounded-md flex items-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-primary/10"
          >
            Start Free Trial
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={handleDemoClick}
            className="px-8 py-4 border border-stitch hover:border-primary/60 text-paper-light font-mono text-sm tracking-wider rounded-md hover:bg-primary/5 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            Request a Demo
          </button>
        </div>

      </div>
    </section>
  );
}
