import React, { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Plans from "./components/Plans";
import HealthInsurance from "./components/HealthInsurance";
import CalculatorComponent from "./components/Calculator";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import QuoteDialog from "./components/QuoteDialog";
import ChatWidget from "./components/ChatWidget";
import AdminDashboard from "./components/AdminDashboard";
import { BrandingMode } from "./types";
import { ShieldCheck, CalendarRange, Clock, ArrowRight } from "lucide-react";

export default function App() {
  const [brandingMode, setBrandingMode] = useState<BrandingMode>(BrandingMode.LIC_PREMIUM_ADVISOR);
  const [selectedPlanFromGrid, setSelectedPlanFromGrid] = useState<string>("");
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  const handleSelectPlan = (planTitle: string) => {
    setSelectedPlanFromGrid(planTitle);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Universal Floating Header */}
      <Header
        currentBranding={brandingMode}
        setBranding={setBrandingMode}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Page Layout Sections */}
      <main className="flex-grow">
        
        {/* About / Introduction Hero Section */}
        <Hero
          currentBranding={brandingMode}
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* Feature Bento Grid */}
        <Plans
          currentBranding={brandingMode}
          onSelectPlan={handleSelectPlan}
        />

        {/* Multi-Brand Health Insurance Portfolio Section */}
        <HealthInsurance onOpenConsultation={() => setIsConsultationOpen(true)} />

        {/* Dynamic Premium Calculation Engine */}
        <CalculatorComponent
          currentBranding={brandingMode}
          selectedPlanFromGrid={selectedPlanFromGrid}
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* Interactive Accordion Frequently Asked Questions */}
        <FAQ />

      </main>

      {/* Corporate Disclaimer & Coordinates footer */}
      <Footer currentBranding={brandingMode} />

      {/* Custom Booking Consultation Dialog Drawer */}
      <QuoteDialog
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />

      {/* Advisor Admin Dashboard Leads Viewer */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Interactive AI Chatbot Consultation Helper widget */}
      <ChatWidget currentBranding={brandingMode} />
    </div>
  );
}
