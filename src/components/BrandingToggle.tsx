import React from "react";
import { BrandingMode } from "../types";
import { Shield, Sparkles } from "lucide-react";

interface ToggleProps {
  currentBranding: BrandingMode;
  onToggle: (mode: BrandingMode) => void;
}

export default function BrandingToggle({ currentBranding, onToggle }: ToggleProps) {
  return (
    <div className="bg-surface-container-high border border-outline-variant/50 p-1 rounded-full flex items-center gap-1 shadow-sm w-fit mx-auto my-3 md:my-0">
      <button
        onClick={() => onToggle(BrandingMode.LIC_PREMIUM_ADVISOR)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
          currentBranding === BrandingMode.LIC_PREMIUM_ADVISOR
            ? "bg-primary text-on-primary shadow-sm scale-100"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
        }`}
      >
        <Shield size={14} className={currentBranding === BrandingMode.LIC_PREMIUM_ADVISOR ? "fill-secondary text-secondary" : ""} />
        <span>LIC Premium Advisor</span>
      </button>

      <button
        onClick={() => onToggle(BrandingMode.K_ADVISOR)}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
          currentBranding === BrandingMode.K_ADVISOR
            ? "bg-primary text-on-primary shadow-sm scale-100"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
        }`}
      >
        <Sparkles size={14} className={currentBranding === BrandingMode.K_ADVISOR ? "text-secondary-container" : ""} />
        <span>K Advisor</span>
      </button>
    </div>
  );
}
