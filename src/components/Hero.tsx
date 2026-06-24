import React from "react";
import { ArrowRight, Sparkles, ShieldCheck, Clock, CalendarDays, ClipboardCheck, MessageSquarePlus } from "lucide-react";

interface HeroProps {
  setActiveTab: (tab: string) => void;
  patientName: string;
}

export default function Hero({ setActiveTab, patientName }: HeroProps) {
  return (
    <div className="relative overflow-hidden py-12 md:py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* TOP HERO BANNER IMAGE - Added based on user request */}
        <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 shadow-md border-2 border-primary-green/15 mb-16 group">
          <img
            src="/src/assets/images/clinic_hero_raiant_1782290021676.jpg"
            alt="Raiant Dental & Medical Suite reception"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/90 via-primary-blue/20 to-transparent flex flex-col justify-end p-8 md:p-12">
            <div className="max-w-2xl text-white space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-primary-green text-white px-3.5 py-1.5 rounded-full inline-block">
                Clinical Excellence
              </span>
              <h2 className="text-2xl md:text-4xl font-serif font-bold tracking-tight text-white leading-tight">
                Step Into Absolute Tranquility & Medical Precision
              </h2>
              <p className="text-white/80 text-xs md:text-sm max-w-lg">
                Our state-of-the-art dental bays, internal diagnostic labs, and serene consulting suites in New Delhi.
              </p>
            </div>
          </div>
        </div>

        {/* Hero Copy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Main Hero Copy - Italian Apothecary / Luxury Medical Journal feel */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-primary-green/20 bg-secondary-green text-primary-green rounded-full text-[10px] font-bold uppercase tracking-widest mx-auto lg:mx-0">
              <Sparkles className="h-3 w-3 text-primary-green animate-pulse" />
              <span>Dental, Medical & Emotional Wellness Suite</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-blue leading-[1.0] tracking-tighter">
              Personalized care <br />
              for the <span className="text-primary-green italic font-normal">radiant</span> <br />
              mind & body.
            </h1>

            <p className="text-primary-blue/70 text-sm md:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Welcome back, <span className="font-bold text-primary-blue">{patientName}</span>. 
              At Radiant Suite, we blend custom orthodontic rehabilitation and chronic care diagnostics with specialized performance anxiety coaching. Absolute clinical excellence, delivered in beautiful, calming spaces.
            </p>

            {/* Quick Action CTAs - Editorial style rounded-full buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab("book")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-green text-white hover:bg-dark-green rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-200 shadow-sm"
                id="hero-book-btn"
              >
                <span>Book Appointment</span>
                <CalendarDays className="h-3.5 w-3.5" />
              </button>

              <button
                onClick={() => setActiveTab("chat")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-blue border border-primary-blue/20 hover:bg-soft-blue rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-200"
                id="hero-portal-btn"
              >
                <span>Direct Consult</span>
                <MessageSquarePlus className="h-3.5 w-3.5 text-primary-blue" />
              </button>
            </div>

            {/* Confidence checklist with thin lines */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-primary-green/10 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ShieldCheck className="h-4 w-4 text-primary-green shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue/70">Accredited Panel</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Clock className="h-4 w-4 text-primary-green shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue/70">On-Time Guarantee</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <ClipboardCheck className="h-4 w-4 text-primary-green shrink-0" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue/70">HIPAA Secure Hub</span>
              </div>
            </div>
          </div>

          {/* Editorial Availability & Clinic Status card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-primary-blue/10 rounded-3xl p-8 shadow-xs relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif font-bold text-primary-blue text-lg flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-green" />
                  <span>Clinical Status</span>
                </h3>
                <span className="px-3 py-1 text-[9px] font-bold text-white bg-primary-green rounded-full uppercase tracking-widest">
                  Active Now
                </span>
              </div>

              <div className="space-y-4 font-sans">
                {/* Hours Box */}
                <div className="p-5 bg-soft-blue/40 rounded-2xl border border-primary-blue/5 flex justify-between items-center">
                  <div>
                    <span className="block text-[10px] uppercase text-primary-blue/40 tracking-widest font-bold mb-0.5">Consultation Hours</span>
                    <span className="text-xs font-bold text-primary-blue">Mon - Sat: 9:00 AM - 8:00 PM</span>
                  </div>
                </div>

                {/* Grid for services count */}
                <div className="grid grid-cols-2 gap-4">
                  <div 
                    onClick={() => setActiveTab("services")}
                    className="p-5 bg-white border border-primary-green/10 rounded-2xl cursor-pointer hover:bg-secondary-green/30 transition-all group"
                  >
                    <span className="block text-3xl font-serif font-bold text-primary-green group-hover:translate-x-1 transition-transform">18+</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue/40">Services Offered</span>
                  </div>
                  <div 
                    onClick={() => setActiveTab("doctors")}
                    className="p-5 bg-white border border-primary-green/10 rounded-2xl cursor-pointer hover:bg-secondary-green/30 transition-all group"
                  >
                    <span className="block text-3xl font-serif font-bold text-primary-green group-hover:translate-x-1 transition-transform">04</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue/40">Clinical Staff</span>
                  </div>
                </div>

                {/* Patient Portal Shortcut */}
                <div 
                  onClick={() => setActiveTab("portal")}
                  className="p-5 bg-soft-blue/30 hover:bg-soft-blue/60 rounded-2xl border border-primary-blue/5 cursor-pointer transition-all flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white rounded-xl border border-primary-green/15 text-primary-green">
                      <ClipboardCheck className="h-4 w-4 animate-bounce" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold text-primary-blue uppercase tracking-widest">Your Patient Portal</span>
                      <span className="text-xs text-primary-blue/50">Access medical records & prescriptions</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-primary-blue/75" />
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* INFINITE SLIDING CLINIC MARQUEE - Added based on user request */}
      <div className="py-12 border-t border-primary-green/10 bg-soft-blue/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8 text-center md:text-left">
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-primary-green bg-secondary-green border border-primary-green/15 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Our Care Spaces
          </span>
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-primary-blue tracking-tight">
            Take a Tour of Radiant Suite
          </h3>
          <p className="text-primary-blue/60 text-xs mt-1 max-w-xl">
            Swipe or hover over our live sliding gallery showcasing pristine, HIPAA-secured treatment bays, wellness consultation rooms, and comfortable lounges.
          </p>
        </div>

        {/* CSS Infinite Marquee slider */}
        <div className="relative w-full overflow-hidden py-4">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAF9F6] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAF9F6] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee flex gap-6">
            {/* Set of 7 premium clinic images */}
            {[
              { src: "/src/assets/images/clinic_hero_raiant_1782290021676.jpg", alt: "Raiant Suite Reception" },
              { src: "/src/assets/images/clinic_dental_bay_1782282616761.jpg", alt: "Premium Dental Consultation Operatory" },
              { src: "/src/assets/images/clinic_therapy_room_1782282631100.jpg", alt: "Clinical Therapy & Counselling Lounge" },
              { src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", alt: "Modern Diagnostics Wing" },
              { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80", alt: "Expert Medical Diagnostics Desk" },
              { src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80", alt: "Restorative Physiotherapy Protocols Room" },
              { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80", alt: "Serene Consultation Workspace" }
            ].map((img, i) => (
              <div 
                key={i} 
                className="w-80 h-52 shrink-0 rounded-2xl overflow-hidden shadow-sm border border-primary-green/10 bg-white relative group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-[10px] uppercase tracking-wider font-bold">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}

            {/* Duplicate the array to achieve completely seamless looping */}
            {[
              { src: "/src/assets/images/clinic_hero_raiant_1782290021676.jpg", alt: "Raiant Suite Reception" },
              { src: "/src/assets/images/clinic_dental_bay_1782282616761.jpg", alt: "Premium Dental Consultation Operatory" },
              { src: "/src/assets/images/clinic_therapy_room_1782282631100.jpg", alt: "Clinical Therapy & Counselling Lounge" },
              { src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80", alt: "Modern Diagnostics Wing" },
              { src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80", alt: "Expert Medical Diagnostics Desk" },
              { src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80", alt: "Restorative Physiotherapy Protocols Room" },
              { src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80", alt: "Serene Consultation Workspace" }
            ].map((img, i) => (
              <div 
                key={`dup-${i}`} 
                className="w-80 h-52 shrink-0 rounded-2xl overflow-hidden shadow-sm border border-primary-green/10 bg-white relative group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-[10px] uppercase tracking-wider font-bold">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
