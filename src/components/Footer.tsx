import React from "react";
import { BrandingMode } from "../types";
import { Shield, Sparkles, Mail, Phone, MapPin, Instagram, Globe, Facebook, Linkedin } from "lucide-react";

interface FooterProps {
  currentBranding: BrandingMode;
}

export default function Footer({ currentBranding }: FooterProps) {
  const isKMode = currentBranding === BrandingMode.K_ADVISOR;

  return (
    <footer className="bg-primary text-on-primary border-t-4 border-secondary pt-16 pb-8 font-sans">
      <div className="max-w-container-max-width mx-auto px-grid-margin grid grid-cols-1 md:grid-cols-12 gap-y-12 gap-x-grid-gutter pb-12 border-b border-white/10 shrink-0">
        
        {/* Left Column - Brand Info */}
        <div className="md:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-2">
            {isKMode ? (
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-white/10 rounded">
                  <Sparkles size={18} className="text-secondary-container" />
                </span>
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white">
                  K Advisor
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-white/10 rounded">
                  <Shield size={18} className="text-secondary-container fill-secondary-container" />
                </span>
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white">
                  LIC Premium Advisor
                </span>
              </div>
            )}
          </div>

          <p className="text-xs text-on-primary-container/80 leading-relaxed max-w-sm">
            Providing verified financial auditing, high cap safety mapping, and sovereign guaranteed schemes built to secure middle-class Indian households. Assuring a risk-free future.
          </p>

          <div className="flex gap-4 text-on-primary-container/70">
            <a href="#" className="hover:text-secondary-container transition-colors"><Facebook size={18} /></a>
            <a href="#" className="hover:text-secondary-container transition-colors"><Linkedin size={18} /></a>
            <a href="#" className="hover:text-secondary-container transition-colors"><Instagram size={18} /></a>
            <a href="#" className="hover:text-secondary-container transition-colors"><Globe size={18} /></a>
          </div>
        </div>

        {/* Column 2 - Category Links */}
        <div className="md:col-span-2.5 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold text-secondary-container tracking-wider">
            Our Services
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-on-primary-container/85">
            <li><a href="#plans" className="hover:text-white transition-colors">Pure Term Life Protection</a></li>
            <li><a href="#plans" className="hover:text-white transition-colors">Child Higher Education Fund</a></li>
            <li><a href="#plans" className="hover:text-white transition-colors">Immediate Pension Annuity</a></li>
            <li><a href="#plans" className="hover:text-white transition-colors">Guaranteed Endowment Savings</a></li>
          </ul>
        </div>

        {/* Column 3 - Regulatory Details */}
        <div className="md:col-span-2.5 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold text-secondary-container tracking-wider">
            Regulatory & Safety
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-on-primary-container/85">
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              <span>LIC Act of 1956 Sec 37</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              <span>Section 80C Tax benefits</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              <span>Guaranteed Maturity Claims</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              <span>Licensed IRDA Agent</span>
            </li>
          </ul>
        </div>

        {/* Column 4 - Direct Contact Coordinates */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold text-secondary-container tracking-wider">
            Get In Touch
          </h4>
          
          <div className="flex flex-col gap-3 text-xs text-on-primary-container/90">
            <div className="flex items-center gap-2.5 select-all">
              <Phone size={14} className="text-secondary-container shrink-0" />
              <span>+91 97188 47764 / +91 92108 47726 (WhatsApp)</span>
            </div>
            
            <div className="flex items-center gap-2.5 select-all">
              <Mail size={14} className="text-secondary-container shrink-0" />
              <span>kashi72313@gmail.com</span>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin size={14} className="text-secondary-container shrink-0 mt-0.5" />
              <span>Certified Advisory Hub, Branch Janakpuri 11A, New Delhi - 110058</span>
            </div>
          </div>
        </div>

      </div>

      {/* Disclaimers & Copyright */}
      <div className="max-w-container-max-width mx-auto px-grid-margin pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col gap-1 text-center md:text-left">
          <p className="text-[10px] text-on-primary-container/60 leading-relaxed font-sans max-w-4xl">
            Disclaimer: Insurance is a subject matter of solicitation. LIC of India does not charge consultation fees on standard policy quotes. All trademark logos &amp; names belong to Life Insurance Corporation of India. Certifications verified under code-specific regulations.
          </p>
          <p className="text-[11px] text-on-primary-container/70 font-semibold mt-2">
            © {new Date().getFullYear()} Mr. Kashi Ram Kushwaha. Created for Mr. Kashi Ram Kushwaha (kashi72313@gmail.com). All Rights Reserved.
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 px-3 py-1.5 rounded text-[10px] font-bold tracking-widest text-secondary-container uppercase shrink-0">
          Sovereign Protection Guaranteed
        </div>

      </div>
    </footer>
  );
}
