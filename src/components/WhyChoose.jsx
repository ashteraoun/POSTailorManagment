import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChoose() {
  const highlights = [
    {
      num: "01",
      title: "Industry Specific",
      desc: "Built from scratch for custom apparel workshops. No need to shoehorn clothing items into standard supermarket POS tools."
    },
    {
      num: "02",
      title: "Easy to Use",
      desc: "Our clean typography layouts and custom sliders ensure that master tailors and cashiers learn the platform in under 20 minutes."
    },
    {
      num: "03",
      title: "Cloud Ready",
      desc: "Instantly synchronizes updates across all active terminals. Run fittings on tablets right next to the styling mirrors."
    },
    {
      num: "04",
      title: "Secure Controls",
      desc: "Role-based privileges safeguard financial ledgers, audit registers, invoice modifications, and product definitions."
    },
    {
      num: "05",
      title: "Highly Scalable",
      desc: "Perfect for single locations scaling into multi-city franchise networks. Add additional registers or storage depots in one click."
    },
    {
      num: "06",
      title: "Built for Speed",
      desc: "Local caches ensure search lists, measurements journals, and invoices process within milliseconds even during high traffic."
    }
  ];

  return (
    <section id="why-choose" className="bg-[#0B0D11] py-24 px-6 relative border-t border-charcoal-border">
      
      {/* Tape ticks background detail */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-tape-ticks opacity-5"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs text-primary uppercase tracking-[0.25em] font-semibold">
            The Difference
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-paper-light mt-3 mb-4">
            Why businesses choose TailorPOS
          </h2>
          <p className="text-sm text-gray-muted leading-relaxed font-sans">
            We understand what happens at the drafting table, the measuring tape, and the checkout counter.
          </p>
        </div>

        {/* 6 Grid Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 rounded-xl border border-charcoal-border hover:border-primary/20 bg-charcoal-card/25 flex flex-col gap-4 relative group"
            >
              {/* Internal layout details */}
              <div className="absolute inset-1 border border-dashed border-primary/5 rounded-lg group-hover:border-primary/25 transition-all pointer-events-none"></div>

              {/* Number Index */}
              <div className="font-mono text-3xl font-bold text-primary/30 group-hover:text-primary transition-colors">
                {item.num}
              </div>

              {/* Heading */}
              <h3 className="font-serif text-lg font-medium text-paper-light">
                {item.title}
              </h3>

              {/* Body */}
              <p className="text-xs text-gray-muted leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
