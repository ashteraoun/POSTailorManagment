import React, { useState, useEffect, useRef } from "react";
import { Scissors, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(80);
  const headerRowRef = useRef(null);

  // Track the header row's real height (it changes between the scrolled
  // and un-scrolled states) so the mobile drawer always starts exactly
  // below it, with zero gap for page content to peek through.
  useEffect(() => {
    const measure = () => {
      if (headerRowRef.current) {
        setHeaderHeight(headerRowRef.current.offsetHeight);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [scrolled]);

  // Lock body scroll while the mobile drawer is open so the page behind it
  // can't be scrolled — this is what was letting other sections "show through".
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

const navItems = [
  { label: "Features", id: "features" },
  { label: "Why Choose Us", id: "why-choose" },
  { label: "Modules", id: "modules" },
  { label: "Packages", id: "packages" },
  { label: "FAQ", id: "faq" },
];

  useEffect(() => {
    const handleScroll = () => {
      // Background scroll check
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active section check
      const scrollPosition = window.scrollY + 100;

      const sections = ["home", "features", "why-choose", "modules", "packages", "faq"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glassmorphic py-4 shadow-lg border-b border-primary/20"
          : "bg-transparent py-6 border-b border-transparent"
      }`}
    >
      <div ref={headerRowRef} className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Wordmark */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="relative p-2 bg-primary/10 rounded-lg border border-primary/20 group-hover:border-primary/50 transition-colors">
            <Scissors className="w-5 h-5 text-primary rotate-45 group-hover:scale-110 transition-transform" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent-red animate-pulse"></div>
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-paper-light">
            Tailor<span className="text-primary">POS</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-mono text-sm tracking-wide transition-all duration-200 relative py-1 cursor-pointer hover:text-primary ${
                activeSection === item.id ? "text-primary" : "text-gray-muted"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full transition-all"></span>
              )}
            </button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("cta-click", { detail: "demo" }),
              )
            }
            className="px-5 py-2 text-sm font-mono tracking-wider text-gray-muted hover:text-paper-light border border-stitch-gray rounded-md hover:border-primary/40 transition-all cursor-pointer"
          >
            Request a Demo
          </button>
          <button
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("cta-click", { detail: "trial" }),
              )
            }
            className="px-5 py-2 text-sm font-mono tracking-wider bg-primary hover:bg-primary-dark text-ink-dark rounded-md font-semibold transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-paper-light hover:text-primary transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay — fully opaque and pinned exactly below the
          header row (via measured height) so no underlying section can
          ever peek through while scrolling. */}
      {isOpen && (
        <div
          className="md:hidden fixed left-0 right-0 bottom-0 z-40 bg-ink-dark backdrop-blur-md border-t border-charcoal-border animate-fade-in flex flex-col justify-between p-8 overflow-y-auto"
          style={{ top: headerHeight }}
        >
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-serif text-2xl tracking-wide py-2 ${
                  activeSection === item.id
                    ? "text-primary border-l-2 border-primary pl-4"
                    : "text-gray-muted hover:text-paper-light"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={() => {
                setIsOpen(false);
                window.dispatchEvent(
                  new CustomEvent("cta-click", { detail: "demo" }),
                );
              }}
              className="w-full py-3.5 text-center font-mono tracking-wider border border-stitch rounded-md text-primary hover:bg-primary/5 transition-all"
            >
              Request a Demo
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                window.dispatchEvent(
                  new CustomEvent("cta-click", { detail: "trial" }),
                );
              }}
              className="w-full py-3.5 text-center font-mono tracking-wider bg-primary text-ink-dark font-bold rounded-md flex items-center justify-center gap-2"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
