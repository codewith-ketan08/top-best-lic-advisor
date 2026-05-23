import React, { useState, useEffect } from "react";
import { UserCheck, ShieldAlert, Award, FileText, Share2, Clipboard, MessageCircle, X, Layers, Phone, Mail, User, ShieldCheck } from "lucide-react";

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"all" | "life" | "health">("all");
  const [quotes, setQuotes] = useState<any[]>([]);
  const [consultations, setConsultations] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [draftMessage, setDraftMessage] = useState<string>("");
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  // Fetch leads from in-memory API stores
  const fetchLeads = async () => {
    setLoading(true);
    try {
      const qRes = await fetch("/api/quotes");
      const qData = await qRes.json();
      if (qData.success) {
        setQuotes(qData.data);
      }

      const cRes = await fetch("/api/consultations");
      const cData = await cRes.json();
      if (cData.success) {
        setConsultations(cData.data);
      }
    } catch (err) {
      console.error("Failed to load leads from local mock stores:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLeads();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter quotes based on selected tab
  const filteredQuotes = quotes.filter(q => {
    if (activeTab === "all") return true;
    if (activeTab === "health") return q.planType === "Health Insurance Plan";
    if (activeTab === "life") return q.planType !== "Health Insurance Plan";
    return true;
  });

  const handleOpenDraftMessage = (lead: any) => {
    setSelectedLead(lead);
    
    // Auto-draft message based on plan type
    let draftText = "";
    if (lead.planType === "Health Insurance Plan") {
      draftText = `*LIC PREMIUM ADVISORY - HEALTH HUB* 🏥

Dear *${lead.name}*,

Thank you for consulting with *Mr. Kashi Ram Kushwaha* (Certified Senior Advisor). We have prepared a customized multi-brand health cover comparison for you:

*Health Proposals Summary:*
• *Sum Assured Cover:* ₹${(lead.coverage/100000).toFixed(0)} Lakhs (Sovereign Guaranteed Safety)
• *Applicant Age:* ${lead.age} Years
• *Aditya Birla Health (Activ Health):* Estimated starting at ₹${(lead.estimatedMonthly || 600).toLocaleString('en-IN')}/month
• *Care Health (Joy/Advantage):* Estimated starting at ₹${Math.round((lead.estimatedMonthly || 600) * 0.95).toLocaleString('en-IN')}/month
• *Star Health (Family Red Carpet):* Estimated starting at ₹${Math.round((lead.estimatedMonthly || 600) * 0.98).toLocaleString('en-IN')}/month
• *Tata AIG Health (Tata Trust):* Estimated starting at ₹${Math.round((lead.estimatedMonthly || 600) * 1.05).toLocaleString('en-IN')}/month

*Key Coverage Highlights:*
✓ 10,000+ Cashless Hospitals across India.
✓ 100% Automatic Restore benefit.
✓ 99.99% Claims Settlement Rate.
✓ Complete Section 80D Tax savings.

We have locked in a direct quote verification window. Let's align via a short call or secure meeting slot to finalize the documentation. 

*Best Regards,*
Mr. Kashi Ram Kushwaha
Certified Senior Advisory Hub, New Delhi`;
    } else {
      draftText = `*LIC PREMIUM ADVISORY - LIFE HUB* 🛡️

Dear *${lead.name}*,

Thank you for consulting with *Mr. Kashi Ram Kushwaha* (Certified Senior Advisor). We have prepared a customized life cover premium proposal:

*Policy Proposal Summary:*
• *Sum Assured Cover:* ₹${(lead.coverage/10000000).toFixed(1)} Crore (LIC Sovereign Guarantee)
• *Applicant Age:* ${lead.age} Years
• *Selected Plan:* ${lead.planType}
• *Estimated Premium:* ₹${(lead.estimatedMonthly || 1000).toLocaleString('en-IN')}/month

*Key Policy Highlights:*
✓ Sovereign safety backed by Sec 37 of LIC Act 1956.
✓ Tax deduction under Section 80C.
✓ 100% Tax-Free maturity claims under Sec 10(10D).

We have locked in a direct quote verification window. Let's align via a short call or secure meeting slot to finalize the documentation.

*Best Regards,*
Mr. Kashi Ram Kushwaha
Certified Senior Advisory Hub, New Delhi`;
    }
    
    setDraftMessage(draftText);
    setCopySuccess(false);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(draftMessage);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleSendWhatsApp = () => {
    const formattedPhone = selectedLead.phone.replace(/[^0-9]/g, "");
    // Default prefix 91 if no country code added
    const phoneWithCode = formattedPhone.length === 10 ? `91${formattedPhone}` : formattedPhone;
    const url = `https://wa.me/${phoneWithCode}?text=${encodeURIComponent(draftMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 font-sans">
      <div className="bg-surface-container-high border border-outline-variant/60 w-full max-w-5xl h-[85vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col relative animate-fade-in-up">
        
        {/* Header */}
        <div className="bg-primary text-on-primary p-6 flex justify-between items-center border-b-4 border-secondary shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 text-secondary-container rounded-lg">
              <UserCheck size={22} className="text-secondary stroke-[2.5]" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg text-white leading-none">
                Advisor Lead Desk (Admin Mode)
              </h3>
              <span className="text-[10px] text-on-primary-container/85 font-medium block mt-1 uppercase tracking-wider">
                Authorized: Mr. Kashi Ram Kushwaha • Live Leads Database
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Inner Content Grid */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          
          {/* Left Column - Leads List */}
          <div className="flex-1 md:w-3/5 border-r border-outline-variant/35 p-6 overflow-y-auto flex flex-col gap-4">
            
            {/* Category tabs */}
            <div className="flex bg-surface-container rounded-lg p-1 gap-1 shrink-0">
              <button
                onClick={() => setActiveTab("all")}
                className={`flex-1 py-2 text-xs font-bold rounded transition-all cursor-pointer text-center ${
                  activeTab === "all" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                All Leads ({quotes.length + consultations.length})
              </button>
              <button
                onClick={() => setActiveTab("life")}
                className={`flex-1 py-2 text-xs font-bold rounded transition-all cursor-pointer text-center ${
                  activeTab === "life" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Life Insurance ({quotes.filter(q => q.planType !== "Health Insurance Plan").length})
              </button>
              <button
                onClick={() => setActiveTab("health")}
                className={`flex-1 py-2 text-xs font-bold rounded transition-all cursor-pointer text-center ${
                  activeTab === "health" ? "bg-primary text-white shadow" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Health Insurance ({quotes.filter(q => q.planType === "Health Insurance Plan").length})
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12 font-bold text-sm text-on-surface-variant">
                Syncing with secure lead servers...
              </div>
            ) : filteredQuotes.length === 0 && consultations.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-outline-variant/50 rounded-xl flex flex-col gap-2 items-center text-on-surface-variant">
                <ShieldAlert size={28} className="text-secondary/70" />
                <span className="text-xs font-bold">No leads found in this category yet.</span>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredQuotes.map((lead) => {
                  const isHealth = lead.planType === "Health Insurance Plan";
                  return (
                    <div
                      key={lead.id}
                      className={`border-2 rounded-xl p-4 bg-white hover:border-primary/30 transition-all shadow-sm ${
                        isHealth ? "border-emerald-500/10 hover:bg-emerald-50/10" : "border-outline-variant/35"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            Quote Request
                          </span>
                          {isHealth && (
                            <span className="text-[9px] font-bold uppercase ml-1.5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                              Health Cover
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] font-bold text-on-surface-variant/80 font-mono">
                          {new Date(lead.submittedAt).toLocaleDateString()} • {new Date(lead.submittedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                      </div>

                      <h4 className="font-display font-black text-sm text-primary flex items-center gap-1.5 mb-1.5">
                        <User size={13} className="text-secondary" />
                        <span>{lead.name}</span>
                      </h4>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-on-surface-variant font-medium font-mono pb-3 border-b border-outline-variant/30 select-all">
                        <div className="flex items-center gap-1.5">
                          <Phone size={11} className="text-primary-container" />
                          <span>{lead.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail size={11} className="text-primary-container" />
                          <span className="truncate max-w-[130px]">{lead.email}</span>
                        </div>
                        <div>Age: {lead.age} Years</div>
                        <div>Sum: ₹{(lead.coverage/10000000).toFixed(1)} Cr</div>
                      </div>

                      <div className="pt-3 flex justify-between items-center">
                        <div className="text-[10px] text-primary font-bold">
                          Selected Policy: <span className="text-secondary">{lead.planType}</span>
                        </div>
                        <button
                          onClick={() => handleOpenDraftMessage(lead)}
                          className="bg-primary hover:bg-primary/95 text-on-primary font-extrabold text-[10px] uppercase px-3 py-1.5 rounded flex items-center gap-1 transition-all cursor-pointer active:scale-95"
                        >
                          <Share2 size={10} />
                          <span>Draft Quote</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Consultations as leads too */}
                {activeTab === "all" && consultations.map((lead) => (
                  <div
                    key={lead.id}
                    className="border-2 border-outline-variant/35 border-dashed rounded-xl p-4 bg-white hover:border-primary/30 transition-all shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-secondary/15 text-primary border border-secondary/20">
                        Consultation Slot
                      </span>
                      <span className="text-[9px] font-bold text-on-surface-variant/80 font-mono">
                        {new Date(lead.submittedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <h4 className="font-display font-black text-sm text-primary flex items-center gap-1.5 mb-1.5">
                      <User size={13} className="text-secondary" />
                      <span>{lead.name}</span>
                    </h4>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-on-surface-variant font-medium font-mono select-all">
                      <div className="flex items-center gap-1.5">
                        <Phone size={11} className="text-primary-container" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Mail size={11} className="text-primary-container" />
                        <span className="truncate max-w-[130px]">{lead.email}</span>
                      </div>
                      <div className="col-span-2 text-[10px] text-primary font-bold">
                        Slot: {lead.preferredDate} at {lead.preferredTimeSlot}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Right Column - Sharing & Drafting Desk */}
          <div className="flex-1 md:w-2/5 p-6 bg-surface-container-low flex flex-col justify-between">
            {selectedLead ? (
              <div className="h-full flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-4 flex-grow overflow-hidden">
                  <div className="flex justify-between items-center border-b border-outline-variant/40 pb-3">
                    <h4 className="font-display font-extrabold text-sm text-primary uppercase tracking-wider flex items-center gap-1.5">
                      <FileText size={16} className="text-secondary" />
                      <span>Lead Sharing Proposal Draft</span>
                    </h4>
                    <button 
                      onClick={() => setSelectedLead(null)}
                      className="text-on-surface-variant hover:text-red-500 font-bold text-xs"
                    >
                      Clear
                    </button>
                  </div>

                  <div className="bg-primary/5 border border-primary-container p-3 rounded-lg flex items-center gap-2">
                    <ShieldCheck size={16} className="text-secondary animate-pulse" />
                    <span className="text-[10px] font-bold text-primary">
                      Ready to send to {selectedLead.name} ({selectedLead.phone})
                    </span>
                  </div>

                  {/* Proposal Textarea view */}
                  <textarea
                    value={draftMessage}
                    onChange={(e) => setDraftMessage(e.target.value)}
                    rows={12}
                    className="w-full flex-grow border border-outline-variant rounded-lg p-4 text-xs font-semibold font-mono leading-relaxed bg-white focus:outline-none focus:border-primary resize-none hide-scrollbar overflow-y-auto"
                  />
                </div>

                <div className="flex flex-col gap-3 shrink-0">
                  <button
                    onClick={handleCopyToClipboard}
                    className={`font-bold text-xs py-3.5 px-6 rounded-lg uppercase flex items-center justify-center gap-2 border cursor-pointer active:scale-95 transition-all ${
                      copySuccess 
                        ? "bg-secondary text-primary border-secondary" 
                        : "bg-white text-primary border-primary hover:bg-primary/5"
                    }`}
                  >
                    <Clipboard size={14} />
                    <span>{copySuccess ? "Successfully Copied!" : "Copy Proposal Text"}</span>
                  </button>

                  <button
                    onClick={handleSendWhatsApp}
                    className="bg-emerald-600 hover:bg-emerald-600/95 text-white font-bold text-xs py-3.5 px-6 rounded-lg uppercase flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all shadow-md"
                  >
                    <MessageCircle size={14} className="fill-current" />
                    <span>Send Proposal via WhatsApp</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col justify-center items-center text-center p-8 border-2 border-dashed border-outline-variant/40 rounded-2xl bg-white/40">
                <Share2 size={36} className="text-primary/20 mb-4 stroke-[1.5]" />
                <h4 className="font-display font-extrabold text-sm text-primary uppercase tracking-wide">
                  No Lead Selected
                </h4>
                <p className="text-xs text-on-surface-variant max-w-xs mt-2 leading-relaxed">
                  Select a quote lead request from the left list by clicking **"Draft Quote"** to automatically generate a professional, formatted health or life proposal ready to be sent to the customer via WhatsApp or copy-pasted!
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
