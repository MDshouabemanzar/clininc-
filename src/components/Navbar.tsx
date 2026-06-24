import React from "react";
import { Sparkles, Calendar, HeartPulse, User } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  patientName: string;
}

export default function Navbar({ activeTab, setActiveTab, patientName }: NavbarProps) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "doctors", label: "The Doctors" },
    { id: "book", label: "Book Appointment" },
    { id: "portal", label: "Patient Portal" },
    { id: "chat", label: "Direct Consult" }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-primary-green/10 px-6 py-4 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Clinic Brand Logo - Premium Editorial Italic Serif */}
        <div 
          onClick={() => setActiveTab("home")} 
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="p-2 bg-primary-green rounded-lg text-white shadow-xs transition-transform group-hover:scale-105">
            <HeartPulse className="h-4 w-4" />
          </div>
          <div>
            <span className="font-serif text-2xl tracking-tighter font-bold uppercase italic text-primary-green">
              Radiant <span className="text-primary-blue font-light">Clinic</span>
            </span>
            <p className="text-[9px] uppercase tracking-[0.25em] text-primary-blue/60 font-bold -mt-1">
              Dental & Medical Suite
            </p>
          </div>
        </div>

        {/* Elegant Navigation Links - Editorial styling */}
        <div className="flex flex-wrap justify-center items-center gap-1.5 md:gap-3">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? "bg-primary-blue text-white"
                    : "text-primary-blue/70 hover:text-primary-blue hover:bg-primary-blue/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Patient quick badge */}
        <div className="hidden lg:flex items-center gap-3 bg-secondary-green border border-primary-green/15 px-4 py-2 rounded-full">
          <div className="h-2 w-2 rounded-full bg-primary-green animate-pulse" />
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-primary-green">
            <User className="h-3.5 w-3.5 text-primary-green" />
            <span>{patientName || "Guest Patient"}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

