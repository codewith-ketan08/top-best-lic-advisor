import React, { useState } from "react";
import { BrandingMode } from "../types";
import { Shield, ShieldCheck, Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  currentBranding: BrandingMode;
  setBranding: (mode: BrandingMode) => void;
  onOpenConsultation: () => void;
  onOpenAdmin: () => void;
}

export default function Header({ currentBranding, setBranding, onOpenConsultation, onOpenAdmin }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollIntoView = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-surface/90 dark:bg-surface-container-highest/90 backdrop-blur-md fixed top-0 w-full z-50 border-b border-outline-variant/30 shadow-none transition-all duration-300">
      <div className="flex justify-between items-center px-grid-margin max-w-container-max-width mx-auto h-20">
        
        {/* LOGO */}
        <div className="flex items-center gap-3">
          {currentBranding === BrandingMode.LIC_PREMIUM_ADVISOR ? (
            <div className="flex items-center gap-2">
              <span className="p-2 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <Shield className="fill-secondary text-secondary" size={24} />
              </span>
              <span className="font-display text-lg md:text-xl font-extrabold text-primary tracking-tight">
                LIC Premium Advisor
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-10 w-10 bg-primary rounded p-1">
                {/* SVG representing the luxury lighting curve K symbol */}
                <svg viewBox="0 0 100 100" className="h-full w-full fill-none stroke-current" style={{ color: "#FFE088" }}>
                  <path d="M25 15 v70 M25 50 L65 15 M38 38 L65 85" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 15 C 10 15, 45 45, 90 10" strokeWidth="8" strokeLinecap="round" style={{ color: "#a7c8ff" }} />
                </svg>
              </div>
              <span className="font-display text-lg md:text-xl font-extrabold text-primary tracking-tight">
                K Advisor
              </span>
            </div>
          )}
        </div>



        {/* NAVIGATION DESKTOP */}
        <nav className="hidden md:flex gap-8 items-center">
          <a
            onClick={(e) => scrollIntoView(e, "about")}
            className="text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors duration-200 cursor-pointer"
            href="#about"
          >
            About
          </a>
          <a
            onClick={(e) => scrollIntoView(e, "plans")}
            className="text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors duration-200 cursor-pointer"
            href="#plans"
          >
            Plans
          </a>
          <a
            onClick={(e) => scrollIntoView(e, "calculator")}
            className="text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors duration-200 cursor-pointer"
            href="#calculator"
          >
            Calculator
          </a>
          <a
            onClick={(e) => scrollIntoView(e, "faq")}
            className="text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors duration-200 cursor-pointer"
            href="#faq"
          >
            FAQ
          </a>
          <button
            onClick={onOpenAdmin}
            className="text-on-surface-variant hover:text-primary font-semibold text-sm transition-colors duration-200 cursor-pointer flex items-center gap-1.5"
          >
            <ShieldCheck size={16} className="text-secondary" />
            <span>Advisor Portal</span>
          </button>
          <button
            onClick={onOpenConsultation}
            className="bg-primary hover:bg-primary/95 text-on-primary font-semibold text-sm px-5 py-2.5 rounded hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <span>Get Consultation</span>
            <PhoneCall size={16} />
          </button>
        </nav>

        {/* MOBILE MENU TRIGGER */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-on-surface p-2 rounded-lg hover:bg-surface-container"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-b border-outline-variant/50 left-0 w-full overflow-hidden absolute top-20 shadow-lg px-grid-margin py-6 flex flex-col gap-4 z-40"
          >


            <a
              onClick={(e) => scrollIntoView(e, "about")}
              className="text-on-surface-variant hover:text-primary text-base font-semibold py-2 block text-center"
              href="#about"
            >
              About
            </a>
            <a
              onClick={(e) => scrollIntoView(e, "plans")}
              className="text-on-surface-variant hover:text-primary text-base font-semibold py-2 block text-center"
              href="#plans"
            >
              Plans
            </a>
            <a
              onClick={(e) => scrollIntoView(e, "calculator")}
              className="text-on-surface-variant hover:text-primary text-base font-semibold py-2 block text-center"
              href="#calculator"
            >
              Calculator
            </a>
            <a
              onClick={(e) => scrollIntoView(e, "faq")}
              className="text-on-surface-variant hover:text-primary text-base font-semibold py-2 block text-center"
              href="#faq"
            >
              FAQ
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="bg-primary hover:bg-primary/95 text-on-primary font-semibold text-base py-3.5 rounded-lg text-center w-full flex justify-center items-center gap-2"
            >
              <PhoneCall size={18} />
              <span>Get Free Consultation</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
