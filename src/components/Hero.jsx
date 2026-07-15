import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import confetti from 'canvas-confetti';

// Correct imports based on your folder structure
import img1 from '../assets/img1.png';
import img2 from '../assets/img-2.png';
import img3 from '../assets/img-3.png';
import img4 from '../assets/img-4.png';
import img5 from '../assets/img-5.png';

const SLIDES = [
  {
    id: 0,
    tag: 'TAILORPOS',
    title: 'The Complete Tailoring ERP',
    subtitle: 'Transform your tailoring shop into a smart, connected, and profitable business. Measurements, appointments, POS, inventory & accounting — all in one platform.',
    backgroundUrl: img1,
    primaryCta: 'Start Free Trial',
    secondaryCta: 'Request a Demo'
  },
  {
    id: 1,
    tag: 'POINT OF SALE',
    title: 'Fast & Smart POS Billing',
    subtitle: 'Quick invoice creation, barcode support, digital receipts, multiple payments, GST compliance and real-time sales tracking designed specifically for tailors.',
    backgroundUrl: img2,
    primaryCta: 'Start Free Trial',
    secondaryCta: 'Request a Demo'
  },
  {
    id: 2,
    tag: 'CUSTOMER CRM',
    title: 'Customer Relationship Mastery',
    subtitle: 'Centralized customer profiles, measurement history, purchase records, loyalty tracking and smart communication tools to build lasting relationships.',
    backgroundUrl: img3,
    primaryCta: 'Start Free Trial',
    secondaryCta: 'Request a Demo'
  },
  {
    id: 3,
    tag: 'APPOINTMENTS & ORDERS',
    title: 'Seamless Booking & Production',
    subtitle: 'Online appointment booking, measurement scheduling, order tracking, production status and automated customer notifications.',
    backgroundUrl: img4,
    primaryCta: 'Start Free Trial',
    secondaryCta: 'Request a Demo'
  },
  {
    id: 4,
    tag: 'MULTI-BRANCH ERP',
    title: 'Scale With Confidence',
    subtitle: 'Complete business visibility across multiple branches. Inventory, staff management, centralized reporting and powerful financial insights.',
    backgroundUrl: img5,
    primaryCta: 'Start Free Trial',
    secondaryCta: 'Request a Demo'
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const goToSlide = useCallback((index) => {
    setCurrent(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (isPlaying) {
      timerRef.current = setInterval(nextSlide, 3000);
    }
  }, [isPlaying, nextSlide]);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleMouseEnter = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleMouseLeave = () => {
    startTimer();
  };

  const fireConfetti = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { 
        x: (rect.left + rect.width / 2) / window.innerWidth, 
        y: (rect.top + rect.height / 2) / window.innerHeight 
      },
      colors: ['#C9974A', '#F5EFE2', '#A63D40'],
      ticks: 80
    });

    const packagesSection = document.getElementById('packages');
    if (packagesSection) packagesSection.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) featuresSection.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  const currentSlide = SLIDES[current];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center pt-20 pb-12"
      style={{ backgroundColor: '#12161C' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Full Background Image Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: `url('${currentSlide.backgroundUrl}')`,
            backgroundPosition: 'center',
            backgroundSize: 'cover'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#12161C]/95 via-[#12161C]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#12161C]/30 to-[#12161C]/90" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#C9974A_0.7px,transparent_1px)] [background-size:45px_45px] opacity-10 z-10 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.7 }}
                className="space-y-8"
              >
                <div className="inline-flex items-center gap-3">
                  <div 
                    className="w-3 h-3 rounded-full bg-[#A63D40] animate-ping" 
                    style={{ boxShadow: '0 0 0 4px rgba(166,61,64,0.3)' }} 
                  />
                  <span className="text-xs tracking-[3px] font-mono uppercase font-semibold text-[#C9974A]">
                    {currentSlide.tag}
                  </span>
                </div>

                <h1 className="text-5xl lg:text-6xl font-semibold leading-tight tracking-[-1px] text-[#F5EFE2]">
                  {currentSlide.title}
                </h1>

                <p className="text-[17px] leading-relaxed max-w-lg text-[#8A8F98]">
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <motion.button
                    onClick={fireConfetti}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-10 py-4 rounded-2xl font-semibold text-base flex items-center gap-3"
                    style={{
                      background: 'linear-gradient(90deg, #C9974A, #E8C77F)',
                      color: '#12161C',
                      boxShadow: '0 10px 30px -10px rgba(201,151,74,0.5)'
                    }}
                  >
                    {currentSlide.primaryCta}
                    <ArrowRight size={20} />
                  </motion.button>

                  <motion.button
                    onClick={scrollToFeatures}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-10 py-4 rounded-2xl font-semibold text-base border transition-colors hover:bg-white/5"
                    style={{ color: '#F5EFE2', borderColor: 'rgba(138,143,152,0.6)' }}
                  >
                    {currentSlide.secondaryCta}
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT DASHBOARD PREVIEW */}
          {/* <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div 
                className="bg-[#0F141B] border border-[#2A323F] rounded-3xl overflow-hidden shadow-2xl"
                style={{ boxShadow: '0 40px 90px -20px rgba(0,0,0,0.9)' }}
              >
                <div className="h-11 bg-[#181F2A] flex items-center px-4 gap-2 border-b border-[#2A323F]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-[#C9974A]" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-[#8A8F98] font-mono">TailorPOS • Dashboard</span>
                  </div>
                </div>

                <div className="p-8 text-center">
                  <div className="text-[#C9974A] text-sm font-mono tracking-widest mb-3">TODAY AT A GLANCE</div>
                  <div className="text-6xl font-semibold text-white mb-1">$1024</div>
                  <div className="text-emerald-400 text-sm">+10% from yesterday</div>

                  <div className="grid grid-cols-2 gap-4 mt-10">
                    <div className="bg-[#1A212F] rounded-2xl p-5">
                      <div className="text-xs text-white/60">ORDERS</div>
                      <div className="text-4xl font-semibold text-white mt-1">10</div>
                    </div>
                    <div className="bg-[#1A212F] rounded-2xl p-5">
                      <div className="text-xs text-white/60">APPOINTMENTS</div>
                      <div className="text-4xl font-semibold text-white mt-1">3</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-8 bg-[#1A212F]/90 backdrop-blur-lg px-9 py-5 rounded-3xl border border-[#2A323F]">
          <button onClick={togglePlay} className="text-[#8A8F98] hover:text-white">
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>

          <div className="flex gap-3">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className="transition-all rounded-full"
                style={{
                  height: '4px',
                  width: current === i ? '52px' : '22px',
                  background: current === i ? '#C9974A' : '#4A5566'
                }}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button onClick={prevSlide} className="p-3 text-[#8A8F98] hover:text-white border border-transparent hover:border-[#C9974A]/40 rounded-2xl transition-all">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextSlide} className="p-3 text-[#8A8F98] hover:text-white border border-transparent hover:border-[#C9974A]/40 rounded-2xl transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}