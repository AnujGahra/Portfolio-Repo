"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Shield } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section on scroll
      const scrollPosition = window.scrollY + 150;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.replace("#", ""));
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.label);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClickItem = (label: string) => {
    setActiveSection(label);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 px-4 md:px-8 py-4 transition-all duration-300">
        <nav
          className={`mx-auto max-w-6xl flex items-center justify-between rounded-full px-6 py-2.5 transition-all duration-300 ${isScrolled
              ? "bg-[#09090b]/80 border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-md max-w-4xl py-2"
              : "bg-transparent border border-transparent py-4"
            }`}
        >
          {/* Logo Section */}
          <a
            href="#home"
            className="flex items-center space-x-2 text-white font-orbitron tracking-widest text-sm font-black group"
          >
            <span className="w-5 h-5 flex items-center justify-center bg-gradient-to-r from-neon-blue to-neon-purple text-[10px] text-black font-extrabold rounded-md shadow-[0_0_10px_rgba(6,182,212,0.4)] transition-transform duration-300 group-hover:rotate-12">
              A
            </span>
            <motion.span
              animate={{ width: isScrolled ? 0 : "auto", opacity: isScrolled ? 0 : 0.8 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden whitespace-nowrap group-hover:opacity-100 font-bold"
            >
              ANUJ.EXE
            </motion.span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleClickItem(item.label)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${activeSection === item.label ? "text-white" : "text-neutral-400 hover:text-neutral-200"
                  }`}
              >
                {activeSection === item.label && (
                  <motion.span
                    layoutId="active-nav-bg"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-full z-[-1]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </div>

          {/* Action CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#contact"
              className="flex items-center space-x-1 bg-white/5 border border-white/10 hover:border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold text-white tracking-wide transition-all hover:bg-white/10 active:scale-95"
            >
              <span>Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neon-blue" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-neutral-400 hover:text-white p-1"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-0 z-30 pt-24 pb-8 px-6 bg-[#050505]/95 border-b border-white/10 backdrop-blur-lg flex flex-col space-y-6"
          >
            <div className="flex flex-col space-y-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleClickItem(item.label)}
                  className={`text-sm uppercase tracking-widest font-bold py-2 border-b border-white/5 ${activeSection === item.label ? "text-neon-blue font-orbitron" : "text-neutral-400"
                    }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center bg-gradient-to-r from-neon-blue to-neon-purple py-3 rounded-xl text-black font-extrabold text-xs uppercase tracking-widest shadow-lg shadow-neon-blue/20"
            >
              Book a Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
