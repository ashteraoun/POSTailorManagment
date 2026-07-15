import React from 'react';
import { Scissors } from 'lucide-react';

export default function Footer() {
  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-ink-dark border-t border-charcoal-border py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary/10 rounded border border-primary/20">
              <Scissors className="w-4 h-4 text-primary rotate-45" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tight text-paper-light">
              Tailor<span className="text-primary">POS</span>
            </span>
          </div>
          <p className="text-xs text-gray-muted tracking-wide font-mono mt-1">
            Fit your business into one platform.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {['features', 'modules', 'packages', 'faq'].map((id) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className="text-xs font-mono uppercase tracking-widest text-gray-muted hover:text-primary transition-colors cursor-pointer"
            >
              {id}
            </button>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center md:text-right">
          <span className="text-[11px] text-gray-muted/80 font-mono">
            &copy; {new Date().getFullYear()} TailorPOS. All rights reserved. Precision crafted software.
          </span>
        </div>

      </div>
    </footer>
  );
}
