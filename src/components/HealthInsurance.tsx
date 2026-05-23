import React from "react";
import { Activity, ShieldCheck, HeartPulse, Sparkles, Building2, Umbrella, Landmark, ArrowRight } from "lucide-react";

interface HealthInsuranceProps {
  onOpenConsultation: () => void;
}

const PARTNER_COMPANIES = [
  {
    name: "Aditya Birla Health",
    color: "from-red-600 to-red-800",
    textColor: "text-red-600",
    bgLight: "bg-red-50 dark:bg-red-950/20",
    borderClass: "border-red-100 hover:border-red-400",
    tagline: "Activ Health & Wellness"
  },
  {
    name: "Tata AIG Health",
    color: "from-blue-600 to-cyan-700",
    textColor: "text-blue-600",
    bgLight: "bg-blue-50 dark:bg-blue-950/20",
    borderClass: "border-blue-100 hover:border-blue-400",
    tagline: "Tata Trust & Care"
  },
  {
    name: "Care Health Insurance",
    color: "from-teal-600 to-emerald-700",
    textColor: "text-teal-600",
    bgLight: "bg-teal-50 dark:bg-teal-950/20",
    borderClass: "border-teal-100 hover:border-teal-400",
    tagline: "Care Joy & Advantage"
  },
  {
    name: "Star Health Insurance",
    color: "from-sky-700 to-blue-900",
    textColor: "text-sky-700",
    bgLight: "bg-sky-50 dark:bg-sky-950/20",
    borderClass: "border-sky-100 hover:border-sky-400",
    tagline: "Star Health Family Red Carpet"
  },
  {
    name: "Reliance General",
    color: "from-indigo-600 to-blue-800",
    textColor: "text-indigo-600",
    bgLight: "bg-indigo-50 dark:bg-indigo-950/20",
    borderClass: "border-indigo-100 hover:border-indigo-400",
    tagline: "Reliance Health Infinity"
  },
  {
    name: "Niva Bupa Health",
    color: "from-yellow-600 to-amber-700",
    textColor: "text-yellow-700",
    bgLight: "bg-yellow-50 dark:bg-yellow-950/20",
    borderClass: "border-yellow-100 hover:border-yellow-400",
    tagline: "ReAssure 2.0 Triple Payout"
  }
];

const HEALTH_BENEFITS = [
  {
    title: "10,000+ Cashless Network",
    description: "Get direct cashless hospitalization across a vast network of top-tier Indian medical centers and hospitals.",
    icon: Building2
  },
  {
    title: "100% Automatic Restore",
    description: "Policy coverage exhausts? Your sum insured is automatically restored 100% for subsequent illnesses or family members.",
    icon: HeartPulse
  },
  {
    title: "Section 80D Tax Benefit",
    description: "Claim tax deductions up to ₹25,000 for self/spouse/children and an additional ₹50,000 for parents' premiums.",
    icon: Landmark
  },
  {
    title: "No Copayment Options",
    description: "Ensure complete safety for your elderly parents without any burden of compulsory hospital bill sharing.",
    icon: Umbrella
  }
];

export default function HealthInsurance({ onOpenConsultation }: HealthInsuranceProps) {
  return (
    <section id="health-insurance" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface relative overflow-hidden font-sans border-t border-outline-variant/30">
      
      {/* Dynamic Background Graphics */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-container-max-width mx-auto px-grid-margin">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <div className="inline-flex items-center gap-1.5 bg-secondary-container/20 border border-secondary/30 text-on-secondary-container text-xs font-semibold px-4 py-2 rounded-full w-fit mx-auto">
            <Activity size={14} className="text-secondary animate-pulse" />
            <span>Multi-Brand Health Insurance Hub</span>
          </div>
          
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-primary tracking-tight">
            Complete Health Cover with India's Top Brands
          </h2>
          
          <p className="text-on-surface-variant text-sm md:text-base">
            Compare, customize, and secure cashless health policies from top-rated insurance providers. Custom coverage mapped to your medical history with 0% hassle.
          </p>
        </div>

        {/* Top Partners Grid */}
        <div className="mb-16">
          <h3 className="text-center font-display font-bold text-lg text-primary mb-8 uppercase tracking-wider">
            Our Certified Health Partners
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_COMPANIES.map((company, index) => (
              <div
                key={index}
                className={`border rounded-xl p-5 flex flex-col justify-between items-center text-center bg-white shadow-sm hover:shadow-md transform hover:-translate-y-1 transition-all duration-300 ${company.borderClass}`}
              >
                {/* Brand Visual Logo Emblem */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${company.color} text-white flex items-center justify-center font-black text-sm shadow-inner mb-4`}>
                  {company.name.split(" ").map(w => w[0]).join("")}
                </div>
                
                <h4 className="font-display font-extrabold text-xs text-primary leading-tight min-h-[32px] flex items-center">
                  {company.name}
                </h4>
                
                <span className="text-[9px] font-bold text-on-surface-variant/80 mt-2 block leading-none">
                  {company.tagline}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-grid-gutter mb-16">
          {HEALTH_BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <div 
                key={idx}
                className="bg-white border border-outline-variant/50 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col gap-4"
              >
                <div className="p-3 bg-primary/5 text-primary rounded-lg w-fit border border-primary/10">
                  <Icon size={24} className="stroke-[2]" />
                </div>
                
                <h4 className="font-display font-extrabold text-sm sm:text-base text-primary">
                  {benefit.title}
                </h4>
                
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call-to-Action Panel */}
        <div className="bg-primary text-on-primary rounded-2xl p-8 sm:p-12 text-center border-b-4 border-secondary shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/5 rounded-full blur-xl"></div>
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-secondary/10 rounded-full blur-xl"></div>
          
          <div className="relative z-10 flex flex-col gap-5 items-center">
            <span className="bg-white/10 text-secondary-container border border-white/20 text-[10px] font-bold px-3 py-1.5 rounded-full tracking-widest uppercase">
              Free Consultation &amp; Quotes Comparison
            </span>
            
            <h3 className="font-display font-black text-xl sm:text-3xl text-white max-w-xl leading-tight">
              Compare Cashless Premiums for Your Family Today
            </h3>
            
            <p className="text-xs sm:text-sm text-on-primary-container/85 max-w-lg leading-relaxed">
              Don't wait for a medical emergency. Let Mr. Kashi Ram Kushwaha evaluate and customize the highest benefits plan from Aditya Birla, TATA AIG, Care, or Star Health matching your budget.
            </p>
            
            <button
              onClick={onOpenConsultation}
              className="bg-secondary text-primary hover:bg-secondary/95 font-extrabold text-xs sm:text-sm px-8 py-4 rounded-lg hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center gap-2 mt-4 cursor-pointer"
            >
              <span>Compare Health Quotes Now</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
