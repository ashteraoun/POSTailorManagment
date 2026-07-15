import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function useCountUp(target, isVisible, duration = 1800) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [isVisible, target, duration]);

  return count;
}

export function StatCounter({ value, suffix = '', label, duration = 1800 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const count = useCountUp(value, isVisible, duration);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-4xl md:text-5xl font-bold text-primary tabular-nums">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="font-mono text-xs text-gray-muted uppercase tracking-widest mt-2">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="bg-[#0B0D11] py-16 px-6 border-t border-charcoal-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 divide-x divide-charcoal-border/50">
        <StatCounter value={128} suffix="+" label="Orders today" duration={1400} />
        <StatCounter value={4230} prefix="$" suffix="" label="Avg daily revenue" duration={1800} />
        <StatCounter value={50} suffix="+" label="Branches supported" duration={1200} />
        <StatCounter value={99} suffix="%" label="Uptime SLA" duration={1500} />
      </div>
    </section>
  );
}
