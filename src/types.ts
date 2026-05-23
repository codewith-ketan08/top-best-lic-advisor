export enum BrandingMode {
  LIC_PREMIUM_ADVISOR = "LIC_PREMIUM_ADVISOR",
  K_ADVISOR = "K_ADVISOR",
}

export interface InsurancePlan {
  id: string;
  title: string;
  category: "term" | "child" | "retirement" | "savings";
  description: string;
  bullets: string[];
  icon: string;
  accentClass: string;
  minPremium: number;
}

export interface QuoteRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  coverage: number;
  planType: string;
  submittedAt: string;
  status: "pending" | "contacted" | "quote_generated";
  aiSummary?: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTimeSlot: string;
  message?: string;
  submittedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
