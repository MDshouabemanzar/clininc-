import React, { useState, useEffect, useRef } from "react";
import { DOCTORS } from "../data";
import { Message } from "../types";
import { Send, User, ShieldAlert, Sparkles, CheckCheck, Loader2 } from "lucide-react";

interface MessageCenterProps {
  preselectedDoctorKey: string;
  setPreselectedDoctorKey: (key: string) => void;
}

export default function MessageCenter({ preselectedDoctorKey, setPreselectedDoctorKey }: MessageCenterProps) {
  const [activeDocKey, setActiveDocKey] = useState<string>(preselectedDoctorKey || "general_medicine");
  const [inputText, setInputText] = useState<string>("");
  const [typing, setTyping] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync state if preselectedDoctorKey changes from outside
  useEffect(() => {
    if (preselectedDoctorKey) {
      setActiveDocKey(preselectedDoctorKey);
    }
  }, [preselectedDoctorKey]);

  // Maintain messages in local state separated by doctor key
  const [chatRooms, setChatRooms] = useState<{ [key: string]: Message[] }>({
    general_medicine: [
      {
        id: "msg_gm1",
        sender: "doctor",
        text: "Hello Md Shouabe Manzar. I hope you are tracking your daily blood pressure readings as we discussed in our last consult. Let me know if you are facing any gastric troubles or migraines today.",
        timestamp: "Yesterday, 4:10 PM"
      }
    ],
    dental: [
      {
        id: "msg_dt1",
        sender: "doctor",
        text: "Hi there! This is Dr. Zainab. Just checking in on your composite cavity restoration. Is there any sensitivity to hot or cold water?",
        timestamp: "Monday, 11:30 AM"
      }
    ],
    physio: [
      {
        id: "msg_pt1",
        sender: "doctor",
        text: "Greetings! Hope you are practicing the posture alignment and shoulder stretches we completed on Thursday. How is the stiffness?",
        timestamp: "Friday, 2:15 PM"
      }
    ],
    counsellor: [
      {
        id: "msg_cn1",
        sender: "doctor",
        text: "Hello, welcome to a safe breathing space. If you are experiencing examination pressure, public block, or stress today, we can practice some quick cognitive regulations together. How are you feeling?",
        timestamp: "Yesterday, 6:00 PM"
      }
    ]
  });

  // Active doctor details
  const activeDoctor = DOCTORS.find(d => d.key === activeDocKey) || DOCTORS[0];
  const activeMessages = chatRooms[activeDocKey] || [];

  // Scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages, typing]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: "usr_" + Date.now(),
      sender: "user",
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Append user message
    const updatedHistory = [...activeMessages, userMsg];
    setChatRooms(prev => ({
      ...prev,
      [activeDocKey]: updatedHistory
    }));

    setInputText("");
    setTyping(true);

    try {
      // Call Express full-stack API proxy for secure Gemini execution
      const response = await fetch("/api/doctor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          doctorKey: activeDocKey,
          messageHistory: activeMessages, // Sends room history to preserve context
          userMessage: userMsg.text
        }),
      });

      const data = await response.json();
      
      const doctorReply: Message = {
        id: "doc_" + Date.now(),
        sender: "doctor",
        text: data.reply || "I am here and listening. Let me review your charts in person during our next clinic visit.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatRooms(prev => ({
        ...prev,
        [activeDocKey]: [...prev[activeDocKey], doctorReply]
      }));
    } catch (err) {
      console.error(err);
      const errorReply: Message = {
        id: "err_" + Date.now(),
        sender: "doctor",
        text: "Apologies, my clinical communications link experienced a lag. Please try resending your message shortly.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatRooms(prev => ({
        ...prev,
        [activeDocKey]: [...prev[activeDocKey], errorReply]
      }));
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-[#FAF9F6]" id="messages-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[600px]">
        
        {/* Left Side: Doctor selection */}
        <div className="lg:col-span-4 bg-white border border-primary-blue/10 rounded-3xl p-6 shadow-xs flex flex-col justify-between overflow-y-auto">
          <div className="space-y-5">
            <div>
              <h3 className="font-serif font-bold text-primary-blue text-xl">Direct Consult</h3>
              <p className="text-xs text-primary-blue/60 leading-relaxed mt-1">Select your specialist provider to start a secure clinical chat.</p>
            </div>

            <div className="space-y-2 pt-2">
              {DOCTORS.map((doc) => {
                const isActive = doc.key === activeDocKey;
                const lastMsg = chatRooms[doc.key]?.[chatRooms[doc.key].length - 1];
                return (
                  <button
                    key={doc.key}
                    onClick={() => {
                      setActiveDocKey(doc.key);
                      setPreselectedDoctorKey(doc.key);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                      isActive
                        ? "bg-soft-blue/70 border-primary-blue/15 shadow-xs"
                        : "bg-white border-transparent hover:bg-soft-blue/40"
                    }`}
                  >
                    <img
                      src={doc.image}
                      alt={doc.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border border-primary-blue/10 hover:scale-105 transition-all"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-xs text-primary-blue truncate">{doc.name}</h4>
                      <p className="text-[10px] text-primary-green font-bold uppercase tracking-wider">{doc.title}</p>
                      {lastMsg && (
                        <p className="text-[10px] text-primary-blue/60 truncate mt-1 italic font-sans">
                          {lastMsg.sender === "user" ? "You: " : ""}{lastMsg.text}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secure indicator */}
          <div className="pt-4 border-t border-primary-blue/5 flex items-center gap-2 text-[10px] text-primary-blue/60 bg-secondary-green/30 p-3 rounded-xl mt-4">
            <ShieldAlert className="h-4 w-4 text-primary-green shrink-0" />
            <span className="font-bold uppercase tracking-wider text-[9px] text-primary-green">Protected patient channel. HIPAA Secure.</span>
          </div>
        </div>

        {/* Right Side: Chat Dialog Suite */}
        <div className="lg:col-span-8 bg-white border border-primary-blue/10 rounded-3xl shadow-xs overflow-hidden flex flex-col h-full">
          
          {/* Header */}
          <div className="p-5 bg-soft-blue/30 border-b border-primary-blue/5 flex items-center gap-4 justify-between">
            <div className="flex items-center gap-3">
              <img
                src={activeDoctor.image}
                alt={activeDoctor.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-primary-blue/10 shadow-xs"
              />
              <div>
                <h4 className="font-serif font-bold text-primary-blue text-sm flex items-center gap-1.5">
                  <span>{activeDoctor.name}</span>
                  <Sparkles className="h-3.5 w-3.5 text-primary-green" />
                </h4>
                <p className="text-[10px] text-primary-blue/40 font-bold uppercase tracking-wider">{activeDoctor.title}</p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <span className="text-[9px] uppercase font-bold tracking-widest text-white bg-primary-green px-3 py-1 rounded-full animate-pulse">
                Clinician Active
              </span>
            </div>
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-soft-blue/10">
            {activeMessages.map((msg) => {
              const isMe = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"} items-end gap-2`}
                >
                  {!isMe && (
                    <img
                      src={activeDoctor.image}
                      alt={activeDoctor.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover mb-1 shrink-0"
                    />
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl p-4 text-sm font-sans shadow-xs ${
                      isMe
                        ? "bg-primary-blue text-white rounded-br-none"
                        : "bg-white border border-primary-blue/5 text-primary-blue rounded-bl-none"
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                    <div className="flex items-center justify-end gap-1 mt-1.5 text-[9px] opacity-75">
                      <span>{msg.timestamp}</span>
                      {isMe && <CheckCheck className="h-3 w-3" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing status */}
            {typing && (
              <div className="flex justify-start items-center gap-2">
                <img
                  src={activeDoctor.image}
                  alt={activeDoctor.name}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full object-cover shrink-0"
                />
                <div className="bg-white border border-primary-blue/10 rounded-2xl px-4 py-3 text-xs text-primary-blue/50 font-sans shadow-xs flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary-green" />
                  <span>Dr. {activeDoctor.name.split(" ").pop()} is reviewing logs...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>

          {/* Message Input Form */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-primary-blue/5 bg-white flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Ask ${activeDoctor.name} about ${activeDoctor.specialties[0].toLowerCase()}...`}
              className="flex-1 bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-sm text-primary-blue outline-none transition-all"
              id="chat-input-field"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || typing}
              className="px-6 bg-primary-green hover:bg-dark-green disabled:bg-primary-green/20 text-white disabled:text-primary-blue/30 rounded-xl transition-all shadow-xs flex items-center justify-center shrink-0 cursor-pointer"
              id="send-chat-btn"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
