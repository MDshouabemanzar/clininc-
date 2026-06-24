import React, { useState } from "react";
import { SERVICES } from "../data";
import { HeartPulse, Sparkles, Activity, Brain, CheckCircle2, ChevronRight, Calendar } from "lucide-react";

interface ServicesProps {
  setActiveTab: (tab: string) => void;
  setSelectedCategory?: (cat: string) => void;
}

export default function Services({ setActiveTab, setSelectedCategory }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "HeartPulse":
        return <HeartPulse className="h-5 w-5 text-primary-green" />;
      case "Sparkles":
        return <Sparkles className="h-5 w-5 text-primary-green" />;
      case "Activity":
        return <Activity className="h-5 w-5 text-primary-green" />;
      case "Brain":
        return <Brain className="h-5 w-5 text-primary-green" />;
      default:
        return <HeartPulse className="h-5 w-5 text-primary-green" />;
    }
  };

  const filteredServices = activeCategory === "all" 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-[#FAF9F6]" id="services-section">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-primary-green px-3.5 py-1.5 border border-primary-green/15 bg-white rounded-full inline-block mb-4">
          Clinic Specialties
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-blue tracking-tighter">
          Our Care Pathways
        </h2>
        <p className="text-primary-blue/60 mt-3 text-sm leading-relaxed max-w-xl mx-auto">
          Delivering elite physical therapy, high-precision orthodontics, clinical internal medicine, and compassionate mental health counseling under one curated roof.
        </p>
      </div>

      {/* Category Tabs Filter */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all ${
            activeCategory === "all"
              ? "bg-primary-blue text-white shadow-xs"
              : "bg-white text-primary-blue/60 border border-primary-blue/10 hover:text-primary-blue hover:bg-primary-blue/5"
          }`}
        >
          All Pathways
        </button>
        {SERVICES.map((serv) => (
          <button
            key={serv.category}
            onClick={() => setActiveCategory(serv.category)}
            className={`px-5 py-2.5 rounded-full text-[11px] uppercase tracking-widest font-bold transition-all ${
              activeCategory === serv.category
                ? "bg-primary-blue text-white shadow-xs"
                : "bg-white text-primary-blue/60 border border-primary-blue/10 hover:text-primary-blue hover:bg-primary-blue/5"
            }`}
          >
            {serv.category}
          </button>
        ))}
      </div>

      {/* Services Grid Layout (Elegant Editorial Bento) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredServices.map((service, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl border border-primary-blue/10 p-8 hover:border-primary-green/20 hover:shadow-xs transition-all relative flex flex-col justify-between"
            id={`service-card-${idx}`}
          >
            <div>
              {/* Header */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-primary-blue/5">
                <div className="p-3 bg-secondary-green rounded-xl border border-primary-green/10">
                  {getIcon(service.icon)}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary-blue">
                    {service.category}
                  </h3>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-primary-green bg-secondary-green border border-primary-green/10 px-2.5 py-1 rounded-full mt-1 inline-block">
                    Curated Care
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-primary-blue/70 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Individual items list */}
              <div className="space-y-3.5 mb-8">
                {service.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-start gap-3 text-sm text-primary-blue/80">
                    <CheckCircle2 className="h-4 w-4 text-primary-green mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="pt-6 border-t border-primary-blue/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[11px] text-primary-blue/40 font-bold uppercase tracking-wider">
                * Video & physical consultations
              </span>
              <button
                onClick={() => {
                  if (setSelectedCategory) setSelectedCategory(service.category);
                  setActiveTab("book");
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-secondary-green text-primary-green border border-primary-green/15 hover:bg-primary-green hover:text-white rounded-full text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                <span>Book Pathway</span>
                <Calendar className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
