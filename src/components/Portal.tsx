import React, { useState } from "react";
import { Appointment, MedicalRecord } from "../types";
import { 
  ClipboardCheck, Calendar, Activity, Pill, Plus, Sparkles, CheckCircle2, 
  ChevronRight, Brain, HeartPulse, Sparkle, Loader, FileSpreadsheet, PlusCircle, Check
} from "lucide-react";

interface PortalProps {
  appointments: Appointment[];
  records: MedicalRecord[];
  onAddRecord: (record: MedicalRecord) => void;
  patientName: string;
}

export default function Portal({ appointments, records, onAddRecord, patientName }: PortalProps) {
  // Portal Tab Selection
  const [portalView, setPortalView] = useState<"records" | "appointments" | "add-log">("records");

  // AI Summary State
  const [aiReport, setAiReport] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  // New Log form state
  const [diagnosis, setDiagnosis] = useState<string>("");
  const [prescription, setPrescription] = useState<string>("");
  const [recommendations, setRecommendations] = useState<string>("");
  const [dept, setDept] = useState<"Dental" | "General Medicine" | "Physiotherapy" | "Mental Health">("General Medicine");
  const [logSuccess, setLogSuccess] = useState<boolean>(false);

  // Trigger Gemini AI report analysis
  const handleGenerateAiReport = async () => {
    setLoadingAi(true);
    setAiReport("");
    try {
      const response = await fetch("/api/analyze-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records, patientName }),
      });
      const data = await response.json();
      if (data.analysis) {
        setAiReport(data.analysis);
      } else {
        setAiReport("Unable to generate analysis at this time. Please check configuration.");
      }
    } catch (err) {
      console.error(err);
      setAiReport("Failed to contact the Radiant AI clinical engine. Make sure server is running.");
    } finally {
      setLoadingAi(false);
    }
  };

  const handleAddLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnosis) return;

    const newRec: MedicalRecord = {
      id: "rec_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      doctorName: dept === "General Medicine" ? "Dr. Shazia Umar" : 
                  dept === "Dental" ? "Dr. Zainab Kamal" : 
                  dept === "Physiotherapy" ? "Dr. Shweta Singh (PT)" : "Wellness Consultant",
      department: dept,
      diagnosis,
      prescription: prescription ? prescription.split(",").map(p => p.trim()) : ["Over the counter consult as recommended"],
      recommendations: recommendations || "General rest and active self-tracking."
    };

    onAddRecord(newRec);
    setLogSuccess(true);
    setDiagnosis("");
    setPrescription("");
    setRecommendations("");

    setTimeout(() => {
      setLogSuccess(false);
      setPortalView("records");
    }, 1500);
  };

  return (
    <div className="py-16 px-6 md:px-12 max-w-7xl mx-auto bg-[#FAF9F6]" id="portal-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Navigation Links & AI Trigger */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-black/5 rounded-3xl p-8 shadow-xs space-y-5">
            <h3 className="font-serif font-bold text-primary-blue text-xl">Patient Portal Hub</h3>
            <p className="text-xs text-primary-blue/60 leading-relaxed">
              Secure clinical medical panel for {patientName}. Browse past clinical visits, download active prescriptions, or check appointment queues.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => setPortalView("records")}
                className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  portalView === "records"
                    ? "bg-primary-blue text-white shadow-xs"
                    : "text-primary-blue/60 hover:bg-soft-blue bg-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>Clinical Records</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  portalView === "records" ? "bg-white/20 text-white" : "bg-primary-green/15 text-primary-green"
                }`}>
                  {records.length}
                </span>
              </button>

              <button
                onClick={() => setPortalView("appointments")}
                className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  portalView === "appointments"
                    ? "bg-primary-blue text-white shadow-xs"
                    : "text-primary-blue/60 hover:bg-soft-blue bg-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4" />
                  <span>Appointments</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  portalView === "appointments" ? "bg-white/20 text-white" : "bg-primary-green/15 text-primary-green"
                }`}>
                  {appointments.length}
                </span>
              </button>

              <button
                onClick={() => setPortalView("add-log")}
                className={`w-full flex items-center justify-between px-5 py-3.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer ${
                  portalView === "add-log"
                    ? "bg-primary-blue text-white shadow-xs"
                    : "text-primary-blue/60 hover:bg-soft-blue bg-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <PlusCircle className="h-4 w-4" />
                  <span>Log Symptoms</span>
                </div>
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* AI Clinical Summary Card (Editorial style matching #FAF9F6 background) */}
          <div className="bg-white border border-primary-blue/10 rounded-3xl p-8 shadow-xs space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary-green animate-pulse" />
              <h4 className="font-serif font-bold text-primary-blue text-lg">AI Clinical Analyzer</h4>
            </div>
            
            <p className="text-xs text-primary-blue/60 leading-relaxed">
              Consolidate your logged symptoms, medical timelines, and appointment charts into an intelligent personal health review using secure cloud processing.
            </p>

            <button
              onClick={handleGenerateAiReport}
              disabled={loadingAi}
              className="w-full py-3.5 bg-primary-green hover:bg-dark-green text-white text-[11px] font-bold uppercase tracking-widest rounded-full transition-all shadow-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loadingAi ? (
                <>
                  <Loader className="h-3.5 w-3.5 animate-spin text-white" />
                  <span>Synthesizing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-white/80" />
                  <span>Synthesize Records</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Side: Tab Contents */}
        <div className="lg:col-span-8">
          
          {/* AI REPORT RESULT PANEL IF GENERATED */}
          {aiReport && (
            <div className="bg-white border border-primary-blue/10 rounded-3xl p-8 mb-8 shadow-xs relative animate-fade-in font-sans">
              <button 
                onClick={() => setAiReport("")}
                className="absolute top-6 right-6 text-primary-blue/50 hover:text-primary-blue font-bold text-xs uppercase tracking-widest cursor-pointer"
              >
                Close [X]
              </button>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-primary-blue/5">
                <div className="p-2.5 bg-secondary-green border border-primary-green/10 rounded-xl">
                  <Activity className="h-5 w-5 text-primary-green" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary-blue text-xl">AI Clinical Synthesis</h4>
                  <span className="text-[9px] text-primary-blue/40 uppercase font-bold tracking-widest">Dynamic Medical Summary</span>
                </div>
              </div>
              
              <div className="prose prose-stone text-primary-blue/80 text-sm leading-relaxed space-y-4 max-h-[350px] overflow-y-auto pr-2">
                {aiReport.split("\n").map((line, lIdx) => {
                  if (line.startsWith("###")) {
                    return <h4 key={lIdx} className="font-serif font-bold text-primary-blue text-base pt-3">{line.replace("###", "")}</h4>;
                  } else if (line.startsWith("1.") || line.startsWith("2.") || line.startsWith("3.")) {
                    return <p key={lIdx} className="pl-4 font-bold text-primary-blue">{line}</p>;
                  } else if (line.startsWith("*")) {
                    return <li key={lIdx} className="list-disc pl-5 text-primary-blue/70">{line.replace("*", "").trim()}</li>;
                  }
                  return <p key={lIdx}>{line}</p>;
                })}
              </div>
            </div>
          )}

          {/* VIEW: CLINICAL RECORDS */}
          {portalView === "records" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-primary-blue/5">
                <h3 className="font-serif text-2xl font-bold text-primary-blue flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-primary-green" />
                  <span>Clinical Records & Transcripts</span>
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary-blue/40">{records.length} Logs Verified</span>
              </div>

              {records.length === 0 ? (
                <div className="bg-white border border-primary-blue/10 rounded-3xl p-12 text-center text-primary-blue/40 font-serif">
                  No active medical logs. Click "Log Symptoms" to add yours.
                </div>
              ) : (
                <div className="space-y-6">
                  {records.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-white border border-primary-blue/10 rounded-3xl p-8 hover:border-primary-green/20 hover:shadow-xs transition-all relative overflow-hidden"
                      id={`record-card-${rec.id}`}
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-primary-green" />
                      
                      {/* Header details */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-primary-blue/5 mb-6">
                        <div>
                          <span className="text-[9px] uppercase font-bold tracking-widest bg-secondary-green border border-primary-green/15 text-primary-green px-2.5 py-1 rounded-md">
                            {rec.department} Department
                          </span>
                          <h4 className="text-primary-blue font-serif font-bold text-xl mt-2">{rec.doctorName}</h4>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="block text-[9px] uppercase tracking-wider text-primary-blue/40 font-bold">Diagnostic Date</span>
                          <span className="text-sm font-mono text-primary-blue font-bold">{rec.date}</span>
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="space-y-4 font-sans text-sm">
                        <div>
                          <span className="block text-[10px] uppercase text-primary-blue/40 tracking-widest font-bold mb-1">Diagnosis / Care Event</span>
                          <p className="text-primary-blue/80 font-medium leading-relaxed">{rec.diagnosis}</p>
                        </div>

                        {/* Prescriptions */}
                        <div>
                          <span className="block text-[10px] uppercase text-primary-blue/40 tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
                            <Pill className="h-3.5 w-3.5 text-primary-green" />
                            <span>Prescribed Therapeutics & Plans</span>
                          </span>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {rec.prescription.map((pres, pIdx) => (
                              <span
                                key={pIdx}
                                className="text-xs bg-soft-blue text-primary-blue border border-primary-blue/10 px-3.5 py-1.5 rounded-full font-semibold"
                              >
                                {pres}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Recommendations */}
                        <div>
                          <span className="block text-[10px] uppercase text-primary-blue/40 tracking-widest font-bold mb-1">Clinical Recommendations</span>
                          <p className="text-xs text-primary-blue/60 leading-relaxed">{rec.recommendations}</p>
                        </div>

                        {/* Attachment info */}
                        {rec.attachmentName && (
                          <div className="flex items-center gap-2.5 p-3 bg-secondary-green/30 border border-primary-green/10 rounded-xl max-w-sm mt-4">
                            <FileSpreadsheet className="h-4 w-4 text-primary-green" />
                            <span className="text-xs font-bold text-primary-green/70">{rec.attachmentName}</span>
                            <span className="text-[9px] text-white bg-primary-green uppercase tracking-widest font-bold px-2 py-0.5 rounded ml-auto">Verified</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VIEW: SCHEDULED APPOINTMENTS */}
          {portalView === "appointments" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-primary-blue/5">
                <h3 className="font-serif text-2xl font-bold text-primary-blue flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary-green" />
                  <span>Clinic Appointments</span>
                </h3>
              </div>

              {appointments.length === 0 ? (
                <div className="bg-white border border-primary-blue/10 rounded-3xl p-12 text-center text-primary-blue/40 font-serif">
                  No upcoming appointments found. Use Scheduler to reserve slots.
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-white border border-primary-blue/10 rounded-2xl p-6 hover:border-primary-green/15 hover:shadow-xs transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                      id={`appointment-card-${appt.id}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-secondary-green border border-primary-green/10 text-primary-green rounded-xl">
                          <Activity className="h-5 w-5 animate-pulse" />
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-primary-blue text-lg">{appt.doctorName}</h4>
                          <span className="text-[11px] uppercase tracking-wider text-primary-blue/50 font-bold">{appt.service}</span>
                          <p className="text-[11px] text-primary-blue/40 mt-1">Patient: {appt.patientName}</p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1.5 font-sans">
                        <span className="text-sm font-bold text-primary-blue">{appt.date} at {appt.time}</span>
                        <span className="text-[10px] text-primary-blue/40">Registered: {appt.createdAt}</span>
                        <span className={`text-[9px] uppercase font-bold tracking-widest px-3 py-1 rounded-full mt-1 inline-block ${
                          appt.status === "scheduled" 
                            ? "bg-primary-green text-white" 
                            : appt.status === "completed" 
                            ? "bg-soft-blue text-primary-blue/60" 
                            : "bg-red-50 text-red-600"
                        }`}>
                          {appt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* VIEW: ADD SYMPTOM LOG */}
          {portalView === "add-log" && (
            <div className="bg-white border border-black/5 rounded-3xl p-8 md:p-10 shadow-xs">
              <div className="mb-8">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Log Daily Symptoms & Readings</h3>
                <p className="text-black/60 text-xs mt-2 leading-relaxed">
                  Actively track your physical values (e.g., Blood Pressure, blood glucose) or log mental anxiety levels for direct clinician review.
                </p>
              </div>

              {logSuccess ? (
                <div className="p-8 text-center space-y-4 bg-[#FAF9F6] border border-black/10 rounded-2xl">
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center mx-auto">
                    <Check className="h-5 w-5 stroke-[3px]" />
                  </div>
                  <h4 className="font-serif font-bold text-[#1A1A1A] text-xl">Symptom Saved Successfully</h4>
                  <p className="text-xs text-black/50">Updating patient records database...</p>
                </div>
              ) : (
                <form onSubmit={handleAddLogSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-black/60 uppercase tracking-widest">Clinical Department</label>
                      <select
                        value={dept}
                        onChange={(e) => setDept(e.target.value as any)}
                        className="w-full bg-[#FAF9F6] border border-black/10 focus:border-black rounded-xl px-4 py-3 text-xs text-[#1A1A1A] font-semibold outline-none"
                      >
                        <option value="General Medicine">General Medicine</option>
                        <option value="Dental">Dental Care</option>
                        <option value="Physiotherapy">Physiotherapy</option>
                        <option value="Mental Health">Mental Wellness</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-black/60 uppercase tracking-widest">Logged Value / Prescriptions</label>
                      <input
                        type="text"
                        value={prescription}
                        onChange={(e) => setPrescription(e.target.value)}
                        placeholder="e.g. BP: 124/80, took Advil"
                        className="w-full bg-[#FAF9F6] border border-[#1A1A1A]/10 focus:border-black rounded-xl px-4 py-3 text-xs text-[#1A1A1A] font-semibold outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-black/60 uppercase tracking-widest">Detailed Symptoms</label>
                    <textarea
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      required
                      rows={3}
                      placeholder="Describe exactly what you are experiencing (e.g. morning headache, tooth enamel sensitivity)"
                      className="w-full bg-[#FAF9F6] border border-black/10 focus:border-black rounded-xl px-4 py-3 text-xs text-[#1A1A1A] outline-none resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-black/60 uppercase tracking-widest">Remedies Attempted</label>
                    <input
                      type="text"
                      value={recommendations}
                      onChange={(e) => setRecommendations(e.target.value)}
                      placeholder="e.g. took deep breathing loops, rested 10 mins"
                      className="w-full bg-[#FAF9F6] border border-[#1A1A1A]/10 focus:border-black rounded-xl px-4 py-3 text-xs text-[#1A1A1A] font-semibold outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-black hover:bg-black/90 text-white font-bold text-[11px] uppercase tracking-widest rounded-full transition-all"
                  >
                    Save to Patient Record
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
