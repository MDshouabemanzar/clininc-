import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Doctors from "./components/Doctors";
import BookingForm from "./components/BookingForm";
import Portal from "./components/Portal";
import MessageCenter from "./components/MessageCenter";
import TriageAssistant from "./components/TriageAssistant";
import { INITIAL_RECORDS } from "./data";
import { Appointment, MedicalRecord } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Phone, Mail, MapPin, Clock, HeartPulse } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [preselectedDoctorKey, setPreselectedDoctorKey] = useState<string>("general_medicine");

  // Constant patient values for perfect personal feeling based on user request details
  const patientName = "Md Shouabe Manzar";
  const patientEmail = "shouabemanzar@gmail.com";

  // Load state from LocalStorage on mount
  useEffect(() => {
    const savedAppts = localStorage.getItem("radiant_appointments");
    const savedRecords = localStorage.getItem("radiant_records");

    if (savedAppts) {
      setAppointments(JSON.parse(savedAppts));
    } else {
      // Seed first appointment as completed history or initial reservation
      const initialAppts: Appointment[] = [
        {
          id: "appt_seed1",
          doctorKey: "dental",
          doctorName: "Dr. Zainab Kamal",
          service: "Cosmetic Dentistry & Smile Reconstruction",
          date: "2026-05-12",
          time: "11:30 AM",
          patientName,
          patientEmail,
          patientPhone: "+91 98714 30000",
          symptoms: "Minor discoloration and routine plaque cleaning.",
          status: "completed",
          createdAt: "2026-05-10"
        }
      ];
      setAppointments(initialAppts);
      localStorage.setItem("radiant_appointments", JSON.stringify(initialAppts));
    }

    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    } else {
      setRecords(INITIAL_RECORDS);
      localStorage.setItem("radiant_records", JSON.stringify(INITIAL_RECORDS));
    }
  }, []);

  // Save updates to LocalStorage
  const handleAddAppointment = (appt: Appointment) => {
    const updated = [appt, ...appointments];
    setAppointments(updated);
    localStorage.setItem("radiant_appointments", JSON.stringify(updated));
  };

  const handleAddRecord = (rec: MedicalRecord) => {
    const updated = [rec, ...records];
    setRecords(updated);
    localStorage.setItem("radiant_records", JSON.stringify(updated));
  };

  // Support custom event listening to handle tab redirects beautifully
  useEffect(() => {
    const handleSwitchTab = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };
    window.addEventListener("switch-tab", handleSwitchTab);
    return () => window.removeEventListener("switch-tab", handleSwitchTab);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-black/95 flex flex-col justify-between font-sans selection:bg-black/10 selection:text-black">
      
      {/* HEADER NAVIGATION */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        patientName={patientName} 
      />

      {/* DYNAMIC VIEW ROUTER */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {activeTab === "home" && (
              <Hero 
                setActiveTab={setActiveTab} 
                patientName={patientName} 
              />
            )}

            {activeTab === "services" && (
              <Services 
                setActiveTab={setActiveTab} 
                setSelectedCategory={setPreselectedDoctorKey} 
              />
            )}

            {activeTab === "doctors" && (
              <Doctors 
                setActiveTab={setActiveTab} 
                setPreselectedDoctor={setPreselectedDoctorKey} 
              />
            )}

            {activeTab === "book" && (
              <BookingForm
                preselectedDoctorKey={preselectedDoctorKey}
                setPreselectedDoctorKey={setPreselectedDoctorKey}
                onAddAppointment={handleAddAppointment}
                patientName={patientName}
                patientEmail={patientEmail}
              />
            )}

            {activeTab === "portal" && (
              <Portal
                appointments={appointments}
                records={records}
                onAddRecord={handleAddRecord}
                patientName={patientName}
              />
            )}

            {activeTab === "chat" && (
              <MessageCenter
                preselectedDoctorKey={preselectedDoctorKey}
                setPreselectedDoctorKey={setPreselectedDoctorKey}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* SOLID, PREMIUM MINIMALIST FOOTER (Updated to beautiful Green & Blue Editorial theme) */}
      <footer className="bg-primary-blue text-white border-t border-primary-green/10 pt-16 pb-12 px-6 md:px-12 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Brand block */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-green rounded-lg text-white">
                <HeartPulse className="h-4 w-4" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-white uppercase italic">
                Radiant Suite
              </span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed max-w-sm">
              Integrated dental surgeon care, orthopedic rehabilitation, internal diagnostics, and cognitive wellness support. Elegant medicine designed around your peace of mind.
            </p>
          </div>

          {/* Column 2: Hours */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40">Clinical Hours</h4>
            <div className="space-y-2 text-xs text-white/70">
              <div className="flex justify-between">
                <span>Monday - Saturday:</span>
                <span className="font-bold text-white">9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-white/40 uppercase font-bold">Closed</span>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40">Clinics & Portals</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
              <button onClick={() => setActiveTab("services")} className="text-left hover:text-white transition-all cursor-pointer">Services</button>
              <button onClick={() => setActiveTab("doctors")} className="text-left hover:text-white transition-all cursor-pointer">Doctors</button>
              <button onClick={() => setActiveTab("book")} className="text-left hover:text-white transition-all cursor-pointer">Bookings</button>
              <button onClick={() => setActiveTab("portal")} className="text-left hover:text-white transition-all cursor-pointer">Patient Hub</button>
            </div>
          </div>

          {/* Column 4: Location */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40">Inquiries</h4>
            <div className="space-y-2.5 text-xs text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-white/50 shrink-0" />
                <span>Central Square, Jamia Nagar, New Delhi</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-white/50 shrink-0" />
                <span>+91 98714 30000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-white/50 shrink-0" />
                <span>care@radiantclinic.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer & Bottom info */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-white/40">
          <p>© 2026 Radiant Dental & Medical Suite. All clinical data is encrypted.</p>
          <div className="flex items-center gap-1.5 bg-primary-green/10 border border-primary-green/20 px-4 py-2 rounded-full text-xs text-primary-green">
            <ShieldAlert className="h-4 w-4 text-primary-green shrink-0 animate-pulse" />
            <span className="font-bold uppercase tracking-widest text-[9px] text-primary-green">End-to-End HIPAA Secured Hub</span>
          </div>
        </div>
      </footer>

      {/* AI TRIAGE FLOATING ASSISTANT */}
      <TriageAssistant />

    </div>
  );
}
