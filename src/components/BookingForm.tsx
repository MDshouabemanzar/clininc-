import React, { useState, useEffect } from "react";
import { DOCTORS } from "../data";
import { Appointment } from "../types";
import { CalendarDays, Clock, User, Phone, Mail, Stethoscope, AlertCircle, Sparkles, Check } from "lucide-react";

interface BookingFormProps {
  preselectedDoctorKey: string;
  setPreselectedDoctorKey: (key: string) => void;
  onAddAppointment: (appointment: Appointment) => void;
  patientName: string;
  patientEmail: string;
}

export default function BookingForm({
  preselectedDoctorKey,
  setPreselectedDoctorKey,
  onAddAppointment,
  patientName,
  patientEmail
}: BookingFormProps) {
  // Form State
  const [doctorKey, setDoctorKey] = useState<string>(preselectedDoctorKey || "general_medicine");
  const [service, setService] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [phone, setPhone] = useState<string>("+91 98714 30000"); // Standard default for presentation
  const [symptoms, setSymptoms] = useState<string>("");
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [newAppointment, setNewAppointment] = useState<Appointment | null>(null);

  // Sync state if prop changes
  useEffect(() => {
    if (preselectedDoctorKey) {
      setDoctorKey(preselectedDoctorKey);
    }
  }, [preselectedDoctorKey]);

  // Find active doctor details
  const activeDoctor = DOCTORS.find((d) => d.key === doctorKey) || DOCTORS[0];

  // Set default service when doctor changes
  useEffect(() => {
    if (activeDoctor && activeDoctor.specialties.length > 0) {
      setService(activeDoctor.specialties[0]);
    }
  }, [doctorKey]);

  // Available slots based on doctor key
  const timeSlots = [
    "09:30 AM", "10:30 AM", "11:30 AM", 
    "01:00 PM", "03:30 PM", "04:30 PM", 
    "05:30 PM", "06:30 PM"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) {
      alert("Please select both a date and a time slot for your appointment.");
      return;
    }

    const appt: Appointment = {
      id: "appt_" + Date.now(),
      doctorKey: activeDoctor.key,
      doctorName: activeDoctor.name,
      service,
      date,
      time,
      patientName,
      patientEmail,
      patientPhone: phone,
      symptoms: symptoms || "Routine check-up",
      status: "scheduled",
      createdAt: new Date().toISOString().split("T")[0]
    };

    onAddAppointment(appt);
    setNewAppointment(appt);
    setBookingSuccess(true);
    
    // Reset form fields
    setDate("");
    setTime("");
    setSymptoms("");
  };

  return (
    <div className="py-16 px-6 md:px-12 max-w-4xl mx-auto bg-[#FAF9F6]" id="booking-section">
      {bookingSuccess && newAppointment ? (
        /* SUCCESS SCREEN */
        <div className="bg-white border border-primary-blue/10 rounded-3xl p-8 md:p-12 text-center space-y-8 shadow-xs animate-fade-in">
          <div className="w-16 h-16 bg-secondary-green text-primary-green rounded-full flex items-center justify-center mx-auto border border-primary-green/20">
            <Check className="h-6 w-6 stroke-[3px]" />
          </div>
          
          <div className="space-y-3">
            <h3 className="text-3xl font-serif font-bold text-primary-blue">Appointment Confirmed</h3>
            <p className="text-primary-blue/60 max-w-md mx-auto text-sm leading-relaxed">
              Your appointment at Radiant Clinic has been successfully reserved. A digital copy is stored in your Patient Portal logs.
            </p>
          </div>

          <div className="bg-soft-blue/40 border border-primary-blue/5 rounded-2xl p-6 max-w-md mx-auto text-left space-y-3.5 font-sans">
            <div className="flex justify-between border-b border-primary-blue/5 pb-2.5 text-[10px]">
              <span className="text-primary-blue/40 uppercase font-bold tracking-widest">Appointment ID:</span>
              <span className="font-mono text-primary-blue font-bold">{newAppointment.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary-blue/50">Provider:</span>
              <span className="font-bold text-primary-blue">{newAppointment.doctorName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary-blue/50">Service Pathway:</span>
              <span className="font-bold text-primary-blue">{newAppointment.service}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary-blue/50">Date & Time Slot:</span>
              <span className="font-bold text-primary-blue">{newAppointment.date} at {newAppointment.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary-blue/50">Patient Registered:</span>
              <span className="font-bold text-primary-blue">{newAppointment.patientName}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => setBookingSuccess(false)}
              className="px-8 py-3.5 bg-primary-green text-white hover:bg-dark-green rounded-full text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-xs"
            >
              Book Another Appointment
            </button>
            <button
              onClick={() => {
                const refreshEvent = new CustomEvent("switch-tab", { detail: "portal" });
                window.dispatchEvent(refreshEvent);
              }}
              className="px-8 py-3.5 bg-white text-primary-blue hover:bg-soft-blue border border-primary-blue/15 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer"
            >
              Go to Patient Portal
            </button>
          </div>
        </div>
      ) : (
        /* APPOINTMENT FORM */
        <div className="bg-white border border-primary-blue/10 rounded-3xl p-8 md:p-12 shadow-xs relative">
          <div className="mb-10">
            <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-primary-green bg-secondary-green border border-primary-green/15 px-3 py-1.5 rounded-full inline-block mb-3">
              Appointment Scheduler
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-blue tracking-tighter">
              Book Your Appointment
            </h2>
            <p className="text-primary-blue/60 text-sm mt-2 leading-relaxed">
              Select your clinical path, book a preferred calendar slot, and share your primary complaints with our expert team.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Doctor selection */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <User className="h-3.5 w-3.5 text-primary-green" />
                  <span>Choose Specialist</span>
                </label>
                <select
                  value={doctorKey}
                  onChange={(e) => {
                    setDoctorKey(e.target.value);
                    setPreselectedDoctorKey(e.target.value);
                  }}
                  className="w-full bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-sm text-primary-blue font-medium outline-none transition-all"
                  id="doctor-select"
                >
                  {DOCTORS.map((doc) => (
                    <option key={doc.key} value={doc.key}>
                      {doc.name} — {doc.department}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-primary-blue/50">
                  Specialist availability: <span className="font-bold text-primary-green">{activeDoctor.availability}</span>
                </p>
              </div>

              {/* Service Selection */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <Stethoscope className="h-3.5 w-3.5 text-primary-green" />
                  <span>Select Consultation Type</span>
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-sm text-primary-blue font-medium outline-none transition-all"
                  id="service-select"
                >
                  {activeDoctor.specialties.map((spec, sIdx) => (
                    <option key={sIdx} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Date and Time Picking */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Date Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <CalendarDays className="h-3.5 w-3.5 text-primary-green" />
                  <span>Select Appointment Date</span>
                </label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-sm text-primary-blue font-medium outline-none transition-all"
                  id="booking-date-input"
                />
              </div>

              {/* Time Slots Selector Grid */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <Clock className="h-3.5 w-3.5 text-primary-green" />
                  <span>Choose Hour Slot</span>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((slot) => {
                    const isSelected = time === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setTime(slot)}
                        className={`py-2 text-[10px] font-bold rounded-lg text-center transition-all cursor-pointer ${
                          isSelected
                            ? "bg-primary-blue text-white shadow-xs"
                            : "bg-[#FAF9F6] text-primary-blue border border-primary-blue/10 hover:bg-soft-blue"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1">
                  <User className="h-3 w-3 text-primary-green" />
                  <span>Patient Name</span>
                </label>
                <input
                  type="text"
                  value={patientName}
                  disabled
                  className="w-full bg-[#FAF9F6]/50 border border-primary-blue/10 text-primary-blue/40 rounded-xl px-4 py-3 text-xs font-semibold cursor-not-allowed outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1">
                  <Mail className="h-3 w-3 text-primary-green" />
                  <span>Patient Email</span>
                </label>
                <input
                  type="text"
                  value={patientEmail}
                  disabled
                  className="w-full bg-[#FAF9F6]/50 border border-primary-blue/10 text-primary-blue/40 rounded-xl px-4 py-3 text-xs font-semibold cursor-not-allowed outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1">
                  <Phone className="h-3 w-3 text-primary-green" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-xs text-primary-blue font-semibold outline-none"
                />
              </div>
            </div>

            {/* Description / Symptoms */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-primary-blue/60 uppercase tracking-widest flex items-center gap-1.5 mb-1">
                <AlertCircle className="h-3.5 w-3.5 text-primary-green" />
                <span>Primary Symptoms & Clinical Concerns</span>
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                rows={3}
                placeholder="Describe any issues, duration, or special requests (e.g. gum sensitivity, hypertension triggers, specific exam anxieties)"
                className="w-full bg-[#FAF9F6] border border-primary-blue/15 focus:border-primary-green rounded-xl px-4 py-3 text-sm text-primary-blue outline-none transition-all resize-none"
              />
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-4 bg-primary-green hover:bg-dark-green text-white font-bold text-[11px] tracking-widest uppercase rounded-full transition-all duration-200 shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                id="submit-booking-btn"
              >
                <span>Request Clinical Appointment</span>
                <Sparkles className="h-3.5 w-3.5 text-white/85" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
