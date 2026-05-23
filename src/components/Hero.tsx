import React from "react";
import { BrandingMode } from "../types";
import { Award, CalendarRange, Calculator, Star, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "motion/react";
import kashiImage from "../kashi.jpg";

interface HeroProps {
  currentBranding: BrandingMode;
  onOpenConsultation: () => void;
}

export default function Hero({ currentBranding, onOpenConsultation }: HeroProps) {
  const isKMode = currentBranding === BrandingMode.K_ADVISOR;

  const scrollToCalculator = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("calculator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="relative min-h-[90vh] flex items-center pt-24 pb-section-gap-mobile md:pb-section-gap-desktop overflow-hidden bg-surface">
      
      {/* Background image & gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Happy Indian family smiling on couch in modern lit home."
          className="w-full h-full object-cover object-center opacity-25 md:opacity-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxhEwb4HK2BiIIXAyB7H7NU4HfMPe8qxFYQSINo1dPEQTtoVutTZQwkZAOCbupPcBjtWBQ1PStdpX9wAQdllFKPs-yplNHukSfscv_ppMbWp8EZDTsfCJuMyyfEvWKD80ctItXSsfhMSgU-OHhvsDI7VtZjAM1v2Yvqptf8ihcrceQmDohQC6VrrdSaoSOFtOGcrg_g58Y-XM_k0t8e2RuHa4d7Spt9XuqoZwqPnucptRAX-_7-i45xIjomVOin8h-mPVRXKuu50Ff"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 to-surface/40"></div>
      </div>

      <div className="relative z-10 w-full max-w-container-max-width mx-auto px-grid-margin grid grid-cols-1 lg:grid-cols-12 gap-grid-gutter items-center">
        
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          <div className="inline-flex items-center gap-2 bg-secondary-container/20 border border-secondary/30 px-4 py-2 rounded-full w-max text-on-secondary-container">
            <Award size={18} className="text-secondary stroke-[2.5]" />
            <span className="font-semibold text-xs md:text-sm tracking-wide">
              {isKMode ? "Certified K Financial Advisor • 25+ Years Exp" : "Certified LIC Advisor • 25+ Years Exp"}
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-5xl text-primary tracking-tight leading-tight">
            Secure Your Family’s Future with{" "}
            <span className="text-secondary select-all font-extrabold">
              {isKMode ? "Trusted K Advisor" : "Trusted LIC Insurance"}
            </span>{" "}
            Solutions
          </h1>

          <p className="text-on-surface-variant text-base md:text-lg max-w-2xl leading-relaxed font-sans">
            Expert financial planning, retirement coverage, child education milestones, and wealth-growth investments. Build a strong foundation of life-long security with verified advisory.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="bg-primary hover:bg-primary/95 text-on-primary font-semibold text-sm px-8 py-4 rounded hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md flex justify-center items-center gap-2.5 cursor-pointer"
            >
              <span>Get Free Consultation</span>
              <CalendarRange size={18} className="text-secondary-container" />
            </button>
            <button
              onClick={scrollToCalculator}
              className="bg-surface-container border-2 border-primary text-primary hover:bg-primary/5 font-semibold text-sm px-8 py-4 rounded hover:scale-[1.03] active:scale-[0.98] transition-all flex justify-center items-center gap-2.5 cursor-pointer"
            >
              <span>Calculate Premium</span>
              <Calculator size={18} />
            </button>
          </div>

          {/* Customer Reviews/Trust indicator */}
          <div className="flex items-center gap-6 pt-8 border-t border-outline-variant/30 mt-4">
            <div className="flex -space-x-3.5 overflow-hidden">
              <img
                alt="Client Review"
                className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr6Y6ifDcVQjM0-eCelJ6e1braXBJEWCt-kFRqPvtNfy5Czr_s5F2tAb8dqm6VfBvaW1fdr9zLFg7iIRS2R8x-NThKk_QDJ80KAs73WG8bCidNSkRJPJwkmNplZqxtBHsx76LcA_F3CaiM3yBzXl3ueydtr86tAmNFLQ_-bfXtE8a0OhP75Qqy60HxclyxqR5UeXLWDbmkyjDPTvnKM0PLXjuq4LGZT7XHTx-Bl5XpX7rYQQ4VfVsVnKgdXGk-mVZpk5HQAX4AgBHU"
              />
              <img
                alt="Client Review"
                className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdOdJqRZYxxwPAYRwvP7DHrtCX2q9OPD3v9brxc27jfHOGyJ8KnnMLkLgvrCzPtomKLxMLnkCScLe1Khs3OphgPVblZw4gILJlmxiJi4_tAd3eNGMUvluKHB5jA2hsm-os6JS5hvR41VO2NuqnjzX1pETPSiSEPc25QxiBQG02vNkr_7sGLC6-SkIXsPcJztT6V_747MIp5jCTA-8MBJyvj0dNdVzFVsgV2kMjfR8dglya7VSyZRxSdKWrIpXRT9UrEoSbnuHlE1PK"
              />
              <img
                alt="Client Status"
                className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNeaXkcPcFCTspjEPfKOV9wHAwiLZzCmI-1BrQqP2cHp6YRD7ZfG1UD2sOu_DEk6Wj7YmmD8_4cNjyoYIAqxFGGPyc-fTwsZBil9uwfMbS0zuHbC9g3SIZgHuAt2yowCvTw6YVlOJYL6PhhOYkyjrOUlhGFDf_rfdwRZbiXU-k3_lLzQAqokY2gclF-l2ZIseIgXTGG7zraalP3bKFa6lJ2g1lV3WC4sXsw-MldhwHi0C5klkVNgIJIhXm7-0tcc2CWLVDo2lSFbeP"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex text-secondary gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-secondary text-secondary" />
                ))}
              </div>
              <span className="text-xs md:text-sm font-semibold text-on-surface-variant mt-1 font-sans">
                Trusted by 500+ Happy Families
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Graphics / Advisor badge */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="relative w-full aspect-square rounded-full border border-primary/10 flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-full animate-pulse"></div>
            
            <div className="glass-panel w-full h-full rounded-full shadow-lg flex flex-col items-center justify-center p-8 relative overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-primary/20">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/15 rounded-full blur-2xl"></div>
              
              {/* Photo of Agent */}
              <div className="relative mb-4">
                <img
                  alt="Certified LIC Advisor - Mr. Kashi Ram Kushwaha"
                  className="w-40 h-40 rounded-full object-cover border-4 border-white/50 shadow-md transform hover:scale-[1.05] transition-transform duration-300"
                  src={kashiImage}
                />
                <div className="absolute bottom-2 right-2 bg-white p-1.5 rounded-full shadow border border-outline-variant/30">
                  <ShieldCheck size={20} className="text-primary fill-secondary" />
                </div>
              </div>

              <h3 className="font-display text-xl font-bold text-primary text-center">
                Mr. Kashi Ram Kushwaha
              </h3>
              <p className="text-xs font-semibold text-secondary uppercase tracking-wider text-center mb-1">
                Certified Premium Financial Advisor
              </p>
              <p className="text-[10px] font-extrabold text-secondary text-center tracking-wide mb-2 uppercase flex items-center justify-center gap-1">
                <span>🏆 Top LIC Advisor in All Over India</span>
              </p>
              <p className="text-[11px] font-bold text-primary/80 text-center mb-3">
                Over 25+ Years of Trusted Advisory
              </p>
              
              <div className="flex flex-col gap-2 items-center mt-1">
                <div className="flex items-center gap-1.5 bg-primary/5 text-primary text-xs px-3 py-1.5 rounded-full font-semibold">
                  <HeartPulse size={14} className="text-secondary" />
                  <span>Life &amp; Annuity Specialist</span>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-700 text-xs px-3 py-1.5 rounded-full font-semibold border border-emerald-500/20">
                  <HeartPulse size={14} className="text-emerald-600 animate-pulse" />
                  <span>Health Insurance Advisor • 99.99% Claim Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
