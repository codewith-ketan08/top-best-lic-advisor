import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User, Sparkles, AlertCircle, Bot } from "lucide-react";
import { ChatMessage, BrandingMode } from "../types";
import { motion, AnimatePresence } from "motion/react";
import kashiImage from "../kashi.jpg";

interface ChatWidgetProps {
  currentBranding: BrandingMode;
}

export default function ChatWidget({ currentBranding }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "wel-1",
      role: "model",
      text: "Namaste! I am K Premium Advisor's Certified AI Financial Planner. How can I assist you with LIC Pure Term covers, Child Education Milestone funds, or tax savings under Section 80C today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const isKMode = currentBranding === BrandingMode.K_ADVISOR;

  // Auto scroll to chat bot message bottom
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const chatHistoryForBackend = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistoryForBackend
        })
      });

      const resData = await res.json();
      if (resData.success) {
        const botMsg: ChatMessage = {
          id: `bm-${Date.now()}`,
          role: "model",
          text: resData.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botMsg]);
      } else {
        throw new Error(resData.error || "Failed stream");
      }
    } catch (err) {
      // Fallback response simulation
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: `bm-err-${Date.now()}`,
          role: "model",
          text: "I apologize, our secure channel is heavily loaded right now. Term life products yield up to 100% tax benefits under Section 80C! I highly recommend submitting a Quick Premium Estimate above, and Certified Advisor Mr. Kashi Ram Kushwaha will call you back directly shortly.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botMsg]);
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = (query: string) => {
    handleSendMessage(query);
  };

  const SUGGESTION_ITEMS = [
    "What is LIC Sovereign Guarantee?",
    "Explain Child Premium Waiver Benefit",
    "Which is better: Term Life or Savings?",
    "Tax benefits on Maturity payout?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[90] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-[90vw] sm:w-[400px] h-[550px] bg-white border border-outline-variant rounded-xl shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-primary text-on-primary p-4 flex justify-between items-center border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    alt="Mr. Kashi Ram Kushwaha Avatar"
                    className="w-10 h-10 rounded-full object-cover border border-white/30"
                    src={kashiImage}
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-white rounded-full"></span>
                </div>
                
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5 leading-none">
                    <span>{isKMode ? "K Advisor Companion" : "LIC Premium AI"}</span>
                    <Sparkles size={11} className="text-secondary-container" />
                  </h4>
                  <span className="text-[10px] text-on-primary-container/80 font-medium">Verified Active • Online</span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Pane area */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-surface-container-low hide-scrollbar">
              {messages.map((msg) => {
                const isBot = msg.role === "model";
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 max-w-[85%] ${isBot ? "self-start" : "self-end flex-row-reverse"}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                      isBot ? "bg-primary text-secondary-container border-primary" : "bg-white text-primary border-outline-variant"
                    }`}>
                      {isBot ? <Bot size={13} className="text-secondary" /> : <User size={13} />}
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <div className={`p-3 rounded-lg text-xs font-semibold leading-relaxed ${
                        isBot
                          ? "bg-white text-primary border border-outline-variant/40 shadow-sm"
                          : "bg-primary text-on-primary"
                      }`}>
                        {msg.text}
                      </div>
                      <span className={`text-[9px] font-medium text-on-surface-variant/70 px-1 mt-0.5 ${isBot ? "text-left" : "text-right"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex gap-2.5 items-center self-start bg-white border border-outline-variant/30 p-3 rounded-lg text-xs max-w-[85%] animate-pulse">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-secondary">
                    <Bot size={11} className="text-secondary" />
                  </div>
                  <span className="text-on-surface-variant font-bold">Drafting smart insurance quotes...</span>
                </div>
              )}
              
              <div ref={chatBottomRef}></div>
            </div>

            {/* Instant Suggestion Pills */}
            {messages.length < 3 && (
              <div className="px-4 py-2 bg-surface border-t border-outline-variant/30 overflow-x-auto whitespace-nowrap hide-scrollbar flex gap-2">
                {SUGGESTION_ITEMS.map((pill, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(pill)}
                    className="text-[10px] font-bold text-primary bg-primary/5 border border-primary/10 hover:border-primary/35 px-3 py-1.5 rounded-full inline-block transition-all cursor-pointer"
                  >
                    {pill}
                  </button>
                ))}
              </div>
            )}

            {/* Input Footer Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-3 border-t border-outline-variant/40 flex gap-2 items-center bg-white shrink-0"
            >
              <input
                type="text"
                placeholder="Ask our Certified Advisor AI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 border border-outline-variant rounded-md px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-primary hover:bg-primary/95 text-on-primary p-2.5 rounded-md flex items-center justify-center cursor-pointer transition-transform duration-200 active:scale-95"
              >
                <Send size={14} className="text-white fill-current" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary text-on-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-2xl relative border-2 border-secondary hover:scale-105 active:scale-95 transition-all text-on-primary hover:text-white cursor-pointer group"
        aria-label="Toggle chat assistant"
      >
        <span className="absolute -top-1.5 -right-1.5 bg-secondary text-primary text-[10px] font-extrabold px-1.5 py-0.5 rounded-full animate-bounce">
          AI
        </span>
        <MessageSquare size={24} className="text-secondary shrink-0" />
      </button>

    </div>
  );
}
