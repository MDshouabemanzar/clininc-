import React from "react";
import { DOCTORS } from "../data";
import { Doctor } from "../types";
import { Calendar, MessageSquare, Award, Clock, ArrowRight, UserCheck } from "lucide-react";

interface DoctorsProps {
  setActiveTab: (tab: string) => void;
  setPreselectedDoctor?: (docKey: string) => void;
}

export default function Doctors({ setActiveTab, setPreselectedDoctor }: DoctorsProps) {
  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-[#FAF9F6]" id="doctors-section">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-primary-green px-3.5 py-1.5 border border-primary-green/15 bg-white rounded-full inline-block mb-4">
          Our Lead Clinicians
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-blue tracking-tighter">
          Meet Our Specialist Panel
        </h2>
        <p className="text-primary-blue/60 mt-3 text-sm leading-relaxed max-w-xl mx-auto">
          Highly trained, board-certified clinicians committed to absolute medical safety, technical precision, and deep emotional counseling.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {DOCTORS.map((doctor) => (
          <div
            key={doctor.key}
            className="bg-white border border-primary-blue/10 rounded-3xl overflow-hidden hover:border-primary-green/20 hover:shadow-xs transition-all flex flex-col sm:flex-row"
            id={`doctor-card-${doctor.key}`}
          >
            {/* Doctor Image Block - grayscale for premium editorial feel */}
            <div className="sm:w-2/5 relative h-64 sm:h-auto bg-[#FAF9F6]">
              <img
                src={doctor.image}
                alt={doctor.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-115 hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-4 left-4 bg-primary-green text-white text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-xs">
                {doctor.department}
              </div>
            </div>

            {/* Doctor Info Details */}
            <div className="p-8 sm:w-3/5 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-primary-blue tracking-tight">
                  {doctor.name}
                </h3>
                <p className="text-primary-blue/70 font-bold uppercase tracking-wider text-[11px] mt-1">
                  {doctor.title}
                </p>
                <p className="text-[11px] text-primary-blue/40 italic mt-1 font-serif">
                  {doctor.credentials}
                </p>

                {/* Micro bio */}
                <p className="text-primary-blue/60 text-xs leading-relaxed mt-4 line-clamp-3">
                  {doctor.bio}
                </p>

                {/* Specialized Pills */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {doctor.specialties.slice(0, 3).map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[9px] font-bold uppercase tracking-widest border border-primary-green/10 bg-secondary-green text-primary-green px-2.5 py-1 rounded-md"
                    >
                      {spec}
                    </span>
                  ))}
                  {doctor.specialties.length > 3 && (
                    <span className="text-[9px] font-bold text-primary-blue/40 bg-soft-blue px-2.5 py-1 rounded-md">
                      +{doctor.specialties.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Timing & Immediate Actions */}
              <div className="mt-6 pt-5 border-t border-primary-blue/5 space-y-4">
                <div className="flex items-center gap-2 text-xs text-primary-blue/70">
                  <Clock className="h-3.5 w-3.5 text-primary-green shrink-0" />
                  <span className="font-sans font-medium">Availability: <strong className="text-primary-blue font-bold">{doctor.availability}</strong></span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      if (setPreselectedDoctor) setPreselectedDoctor(doctor.key);
                      setActiveTab("book");
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-primary-green text-white hover:bg-dark-green rounded-full text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-xs"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Book Slot</span>
                  </button>

                  <button
                    onClick={() => {
                      if (setPreselectedDoctor) setPreselectedDoctor(doctor.key);
                      setActiveTab("chat");
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-white text-primary-blue border border-primary-blue/20 hover:bg-soft-blue rounded-full text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-primary-blue" />
                    <span>Chat Direct</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
