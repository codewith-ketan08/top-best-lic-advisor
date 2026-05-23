import React from "react";
import { Shield, GraduationCap, Heart, Coins, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { InsurancePlan, BrandingMode } from "../types";

interface PlansProps {
  currentBranding: BrandingMode;
  onSelectPlan: (planType: string) => void;
}

const PLANS_DATA: InsurancePlan[] = [
  {
    id: "term-pure",
    title: "Pure Term Life Protection",
    category: "term",
    description: "Secure high life-cover at incredibly low premium rates to ensure absolute protection for your dependents during your prime earning years.",
    bullets: [
      "High sum assured (₹1 Crore upwards)",
      "Premium lock-in for the entire tenure",
      "Sovereign safety guarantee from LIC",
      "Full Section 80C Income Tax benefits"
    ],
    icon: "Shield",
    accentClass: "border-primary/20 bg-primary/5 hover:border-primary/40",
    minPremium: 450
  },
  {
    id: "child-milestone",
    title: "Child Future & Higher Education",
    category: "child",
    description: "Provide a bulletproof shield for your child's college degree or wedding plans. Ensures a guaranteed sum for crucial life milestones.",
    bullets: [
      "Milestone-based guaranteed payouts",
      "Premium Waiver benefit if parent passes away",
      "Flexible payment modes to match goals",
      "Sovereign safety for educational funds"
    ],
    icon: "GraduationCap",
    accentClass: "border-secondary/20 bg-secondary/5 hover:border-secondary/40",
    minPremium: 1200
  },
  {
    id: "pension-annuity",
    title: "Retirement & Guaranteed Pension",
    category: "retirement",
    description: "Enjoy stress-free golden years with standard or immediate pension annuities. Avoid the fear of outliving your investments with zero risk.",
    bullets: [
      "Guaranteed regular retirement payout",
      "Immediate or deferred cash stream options",
      "Protection of capital + added bonuses",
      "Joint-life cover for spouse security"
    ],
    icon: "Heart",
    accentClass: "border-primary-container/20 bg-primary-container/5 hover:border-primary-container/40",
    minPremium: 2500
  },
  {
    id: "savings-wealth",
    title: "Guaranteed Wealth & Tax Savings",
    category: "savings",
    description: "Grow your savings safely with guaranteed maturity values. Shield your wealth with full tax exemptions on maturity payouts.",
    bullets: [
      "Guaranteed growth with bonus addition",
      "100% Tax-Free maturity under 10(10D)",
      "Liquidity options with policy loans",
      "Protects wealth and boosts regular savings"
    ],
    icon: "Coins",
    accentClass: "border-outline/20 bg-surface-container-low hover:border-outline/40",
    minPremium: 1500
  }
];

export default function Plans({ currentBranding, onSelectPlan }: PlansProps) {
  const renderIcon = (iconName: string, category: string) => {
    switch (iconName) {
      case "Shield":
        return <Shield className="text-primary stroke-[2]" size={28} />;
      case "GraduationCap":
        return <GraduationCap className="text-secondary stroke-[2]" size={28} />;
      case "Heart":
        return <Heart className="text-tertiary stroke-[2]" size={28} />;
      case "Coins":
        return <Coins className="text-primary-container stroke-[2]" size={28} />;
      default:
        return <Shield className="text-primary stroke-[2]" size={28} />;
    }
  };

  return (
    <section id="plans" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-container-max-width mx-auto px-grid-margin">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-4">
          <div className="inline-flex items-center gap-1.5 bg-primary/5 text-primary text-xs font-semibold px-3 py-1.5 rounded-full w-fit mx-auto">
            <Sparkles size={12} className="text-secondary" />
            <span>Premium Insurance Portfolio</span>
          </div>
          
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-primary tracking-tight">
            Tailored Insurance Plans for Real Life Needs
          </h2>
          
          <p className="text-on-surface-variant text-sm md:text-base">
            Select standard high-safety schemes backed by sovereign guarantees. Choose a plan to calculate details or book an absolute advisory.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-grid-gutter shrink-0">
          {PLANS_DATA.map((plan, index) => (
            <div
              key={plan.id}
              className={`border-2 rounded-xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-1 group relative overflow-hidden bg-white ${plan.accentClass}`}
            >
              <div>
                {/* Category Pill */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-surface rounded-lg border border-outline-variant/30 flex items-center justify-center">
                    {renderIcon(plan.icon, plan.category)}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">
                    {plan.category}
                  </span>
                </div>

                {/* Plan Content */}
                <h3 className="font-display text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-200 mb-3">
                  {plan.title}
                </h3>
                
                <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* Bullet Points */}
                <div className="border-t border-outline-variant/30 pt-5 mb-6">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Key Highlights:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {plan.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-semibold text-on-surface-variant">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button & Cost display */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-outline-variant/30 mt-auto">
                <div>
                  <span className="text-xs text-on-surface-variant font-medium block">Starting monthly at</span>
                  <span className="text-base font-extrabold text-primary font-mono select-all">₹{plan.minPremium.toLocaleString('en-IN')}*/month</span>
                </div>
                
                <button
                  onClick={() => onSelectPlan(plan.title)}
                  className="bg-primary hover:bg-primary/95 text-on-primary font-bold text-xs px-5 py-3 rounded group/btn flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
                >
                  <span>Select &amp; Estimate</span>
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-8 bg-surface border border-outline-variant/40 rounded-lg p-4 flex items-start gap-2.5 max-w-3xl mx-auto">
          <AlertCircle size={18} className="text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-on-surface-variant leading-relaxed">
            *Premium calculations shown represent estimated starting rates for healthy and non-smoking applicants. Actual policy costs, riders, tax exemptions, and benefits depend on the age, health history, and current guidelines of the Life Insurance Corporation of India.
          </p>
        </div>

      </div>
    </section>
  );
}
