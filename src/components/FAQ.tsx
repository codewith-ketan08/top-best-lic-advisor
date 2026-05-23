import React, { useState } from "react";
import { ChevronDown, HelpCircle, MessagesSquare } from "lucide-react";
import { FAQItem } from "../types";

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is the Sovereign Guarantee of LIC and why does it matter?",
    answer: "Under Section 37 of the Life Insurance Corporation Act of 1956, the Government of India guarantees the payment of all sums assured and bonuses declared by LIC of India in cash. This is the highest level of capital safety in India-making your funds completely bulletproof against market crashes or corporate bankruptcy."
  },
  {
    id: "faq-2",
    question: "Are LIC policy maturity amounts taxable under Indian law?",
    answer: "No, under Section 10(10D) of the Income Tax Act, any sum received under a life insurance policy, including accumulated bonuses on maturity or death claims, is completely tax-free, provided the premium in any year did not exceed 10% of the actual sum assured."
  },
  {
    id: "faq-3",
    question: "How is Mr. Kashi Ram Kushwaha (Kashi Ji) different from direct aggregators?",
    answer: "Direct online aggregators use automated scripts to sell mass-market policies with zero claims support or customized tax integration. Mr. Kashi Ram Kushwaha (Kashi Ji) provides custom multi-generational financial audits, guaranteed premium mappings, high tax exclusions, and personalized doorstep claims assistance when your family needs it most."
  },
  {
    id: "faq-4",
    question: "What is the grace period if I miss a premium payment?",
    answer: "LIC provides a grace period of 30 days for yearly, half-yearly, and quarterly premium payments, and 15 days for monthly payments. If a premium is not paid within this period, the policy lapses, but can be easily revived under active campaigns. We highly recommend setting up NACH auto-debit."
  },
  {
    id: "faq-5",
    question: "How does the Child Premium Waiver Benefit rider work?",
    answer: "The Premium Waiver Benefit (PWB) is a crucial rider for educational plans. If the parent (proposer) passes away during the policy term, all future premiums are completely waived and paid by LIC. The policy continues to run securely, and the guaranteed milestone payouts are given to the child as originally planned."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low">
      <div className="max-w-3xl mx-auto px-grid-margin">
        
        {/* Header */}
        <div className="text-center mb-12 flex flex-col gap-3">
          <div className="inline-flex items-center gap-1.5 bg-primary/5 text-primary text-xs font-semibold px-3 py-1.5 rounded-full w-fit mx-auto">
            <HelpCircle size={14} className="text-secondary" />
            <span>Common Queries Answered</span>
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-primary tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
            Unpack the fundamental rules of Indian insurance, Sovereign safety, and expert tax guidelines.
          </p>
        </div>

        {/* Accordion Wrapper */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-outline-variant/50 rounded-lg overflow-hidden transition-all duration-300 shadow-sm hover:border-primary/20"
              >
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full text-left p-5 sm:p-6 flex justify-between items-center gap-4 focus:outline-none cursor-pointer group"
                >
                  <span className="font-display font-bold text-sm sm:text-base text-primary group-hover:text-secondary transition-colors">
                    {item.question}
                  </span>
                  <span className={`transform transition-transform duration-300 bg-surface p-2 rounded-full border border-outline-variant/30 text-primary ${isOpen ? "rotate-180 text-secondary border-secondary/20" : ""}`}>
                    <ChevronDown size={14} />
                  </span>
                </button>
                
                {/* Expandable Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-96 opacity-100 border-t border-outline-variant/20" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="p-5 sm:p-6 text-xs sm:text-sm text-on-surface-variant leading-relaxed font-sans bg-surface/45">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Contact Box */}
        <div className="mt-12 bg-primary/5 border border-primary/10 rounded-xl p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <h4 className="font-display font-bold text-primary flex items-center justify-center sm:justify-start gap-2">
              <MessagesSquare size={18} className="text-secondary" />
              <span>Have a different policy question?</span>
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed max-w-md">
              Chat directly with our AI companion in the corner, or book a fast screen-to-screen premium call.
            </p>
          </div>
          
          <a
            href="#calculator"
            className="bg-primary hover:bg-primary/95 text-on-primary font-bold text-xs px-5 py-3.5 rounded shrink-0 cursor-pointer"
          >
            Calculate Personal Rate
          </a>
        </div>

      </div>
    </section>
  );
}
