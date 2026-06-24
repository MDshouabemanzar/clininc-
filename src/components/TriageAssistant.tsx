import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, HeartPulse, Sparkles, MessageCircleCode } from "lucide-react";
import { Message } from "../types";

export default function TriageAssistant() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputText, setInputText] = useState<string>("Hello, is there a specialist available for chronic migraines?");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "ta_init",
      sender: "assistant",
      text: "Hello. I am Radiant Assistant, your digital clinical triage guide. Describe your physical symptoms or ask about our specific departments.",
      timestamp: "Now"
    }
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: "usr_" + Date.now(),
      sender: "user",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch("/api/receptionist-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: userMsg.text,
          chatHistory: messages
        })
      });

      const data = await response.json();

      const botMsg: Message = {
        id: "bot_" + Date.now(),
        sender: "assistant",
        text: data.reply || "I am processing your clinical query. Let me connect you with one of our specialized departments.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errMsg: Message = {
        id: "err_" + Date.now(),
        sender: "assistant",
        text: "I experienced a minor network issue. Feel free to use the 'Book Appointment' tab directly!",
        timestamp: "Now"
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Bubble - Minimalist & elegant */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 p-4 bg-[#1A1A1A] text-white hover:bg-black rounded-full shadow-md transition-all hover:scale-105 group border border-white/20"
          id="triage-trigger-btn"
        >
          <div className="relative">
            <HeartPulse className="h-5 w-5 text-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-white border border-black" />
          </div>
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out text-xs font-bold uppercase tracking-widest whitespace-nowrap">
            Clinical Triage
          </span>
        </button>
      )}

      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[480px] bg-white border border-black/10 rounded-3xl shadow-lg flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="p-4 bg-[#1A1A1A] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-white rounded-lg text-black">
                <HeartPulse className="h-4 w-4" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm flex items-center gap-1.5">
                  <span>Radiant Assistant</span>
                  <Sparkles className="h-3 w-3 text-white/80" />
                </h4>
                <p className="text-[9px] uppercase tracking-wider text-white/50 font-bold">Interactive Clinical Triage</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg transition-all text-white/70 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#FAF9F6]">
            {messages.map((msg) => {
              const isMe = msg.sender === "user";
              return (
                <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      isMe
                        ? "bg-[#1A1A1A] text-white rounded-tr-none shadow-xs font-sans"
                        : "bg-white border border-black/5 text-black rounded-tl-none shadow-xs font-sans"
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className="block text-[8px] opacity-60 mt-1 text-right">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-black/5 rounded-2xl px-4 py-2.5 text-[10px] text-black/50 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-black animate-bounce" />
                  <div className="h-1.5 w-1.5 rounded-full bg-black animate-bounce [animation-delay:0.2s]" />
                  <div className="h-1.5 w-1.5 rounded-full bg-black animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 border-t border-black/5 bg-white flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Explain toothache, migraine, clinical hours..."
              className="flex-1 bg-[#FAF9F6] border border-black/10 focus:border-[#1A1A1A] rounded-xl px-3 py-2 text-xs text-black outline-none transition-all"
              id="triage-input"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="p-2.5 bg-black hover:bg-black/95 disabled:bg-black/10 text-white disabled:text-black/30 rounded-xl transition-all shadow-xs shrink-0"
              id="triage-send-btn"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
