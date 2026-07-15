import React from 'react';
import { motion } from 'framer-motion';

export default function Intro() {
  return (
    <section className="bg-ink-dark py-20 px-6 relative overflow-hidden">
      
      {/* Decorative measuring tape ticks divider at the top */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-tape-ticks opacity-15"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Monospace accent tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-block px-3 py-1 border border-primary/20 bg-primary/5 rounded-full mb-6"
        >
          <span className="font-mono text-xs text-primary uppercase tracking-[0.2em] font-semibold">
            Bespoke Software
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl text-paper-light font-medium tracking-tight mb-6 leading-snug"
        >
          Built for modern tailoring businesses.
        </motion.h2>

        {/* Styled dash divider line */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-px bg-primary/40 mx-auto my-6 border-dashed border-t border-primary"
        ></motion.div>

        {/* Narrative Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-muted text-base md:text-lg leading-relaxed font-sans max-w-2xl mx-auto"
        >
          TailorPOS is engineered exclusively for bespoke tailors, high-fashion boutiques, alteration studios, and uniform manufacturers. We merge the artistry of traditional tailoring with the speed of cloud technology, offering you an all-in-one platform to track details, digitize appointments, and catalog client measurements seamlessly.
        </motion.p>
      </div>

      {/* Decorative measuring tape ticks divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-tape-ticks opacity-15"></div>
    </section>
  );
}
