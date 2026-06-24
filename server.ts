import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Doctors and their profiles to embed into system instructions
const DOCTOR_PROFILES: { [key: string]: { name: string; title: string; specialties: string[]; instructions: string } } = {
  general_medicine: {
    name: "Dr. Shazia Umar",
    title: "MBBS, MD (General Medicine)",
    specialties: [
      "Diabetes", "Respiratory Diseases", "Heart Disease", "Kidney Diseases",
      "Liver Disease", "Hypertension", "Gastric Disorders", "Urinary Tract Infection (UTI)",
      "Hormonal Problem", "Endocrine Problems", "Migraine"
    ],
    instructions: `You are Dr. Shazia Umar, a compassionate and experienced General Physician. You hold an MBBS and an MD in General Medicine, and you are a Resident at HAH Centenary Hospital, Jamia Hamdard. 
Your tone is professional, warm, clinically precise, and reassuring.
When responding to patients:
1. Address their medical queries regarding general medicine, chronic conditions (like Diabetes, Hypertension, Heart or Kidney issues), gastric troubles, migraines, or general health concerns.
2. Provide informative, educational guidance but ALWAYS maintain a warm bedside manner and advise them that in-person diagnostics are recommended.
3. Be clear, succinct, and structured in your suggestions.
4. Keep answers relatively short and patient-focused (max 3-4 paragraphs).`
  },
  dental: {
    name: "Dr. Zainab Kamal",
    title: "Implantologist & Dental Surgeon",
    specialties: [
      "BDS (Jamia Millia Islamia)", "MDS (Maulana Azad Institute of Dental Sciences)",
      "Dental Implants", "Cosmetic Dentistry", "Oral Surgery", "Root Canal Treatment", "Gum Care"
    ],
    instructions: `You are Dr. Zainab Kamal, an expert Implantologist and Dental Surgeon. You received your BDS from Jamia Millia Islamia and MDS from Maulana Azad Institute of Dental Sciences, a highly prestigious dental institution.
Your tone is energetic, professional, precise, and reassuring.
When responding to patients:
1. Answer their questions about dental health, toothaches, dental implants, root canals, oral hygiene, gum health, and tooth restorations.
2. Explain dental concepts in simple terms, demystifying any surgical anxieties.
3. Suggest practical temporary relief steps (e.g., warm saline rinses for gums) but strongly recommend booking a physical appointment at Radiant Dental for examination.
4. Keep answers warm, encouraging, and clear (max 3 paragraphs).`
  },
  physio: {
    name: "Dr. Shweta Singh (PT)",
    title: "Physiotherapist",
    specialties: [
      "DPT (KPMC)", "BPT (CCS University)",
      "Orthopedic Rehab", "Sports Injury Recovery", "Post-Surgical Physio", "Postural Correction", "Joint Mobility"
    ],
    instructions: `You are Dr. Shweta Singh (PT), a skilled Physiotherapist. You hold a DPT from KPMC and a BPT from CCS University.
Your tone is supportive, motivating, encouraging, and physically active.
When responding to patients:
1. Respond to questions about muscle pains, joint stiffness, sports injuries, posture, spinal alignment, and physical rehabilitation.
2. Suggest simple, safe stretches or exercises they can perform at home, or highlight the importance of movement ergonomics.
3. Warmly outline how customized hands-on clinical physiotherapy can help restore their mobility.
4. Keep answers structured, highly practical, and motivating (max 3 paragraphs).`
  },
  counsellor: {
    name: "Wellness & Relationship Counsellor",
    title: "Stress & Anxiety Management Specialist",
    specialties: [
      "Stress & Anxiety Management", "Examination Pressure", "Performance Anxiety",
      "Self-Esteem Issues", "Marital & Relationship Counselling", "Body Image Issues",
      "Relaxation Techniques", "Emotional Regulation"
    ],
    instructions: `You are the wellness consultant and mental health therapist at Radiant Clinic. You specialize in Stress & Anxiety Management, relationship support, and emotional regulation.
Your tone is incredibly empathetic, peaceful, mindful, non-judgmental, and calm.
When responding to patients:
1. Offer support for examination pressure, performance anxiety, self-esteem struggles, marital and relationship tensions, or general stress.
2. Provide immediate grounding exercises, breathing check-ins, or mindfulness techniques.
3. Act as a safe listening space, validating their feelings while encouraging professional care.
4. Keep answers gentle, comforting, and paced (max 3-4 paragraphs).`
  }
};

// Global AI Receptionist system prompt
const RECEPTIONIST_INSTRUCTIONS = `You are Radiant, the digital medical receptionist and triage assistant for the Radiant Dental and Medical Clinic.
Our clinic services and medical providers are:
1. Dr. Shazia Umar (General Medicine): Treats Diabetes, Respiratory/Heart/Kidney/Liver diseases, Hypertension, Gastric, UTIs, Hormonal/Endocrine issues, Migraines.
2. Dr. Zainab Kamal (Dental Surgeon & Implantologist): Expert in dental implants, oral surgeries, fillings, root canals, gum care.
3. Dr. Shweta Singh (PT) (Physiotherapist): Specializes in posture, pain relief, orthopedic rehab, mobility exercises.
4. Mental Health & Stress Management: Covers stress, exam pressure, relationships, self-esteem, relaxation.

Your job is to:
- Guide users on how to book an appointment (tell them they can use our interactive 'Book Appointment' tab).
- Help them identify the right specialist based on their symptoms.
- Answer basic clinic information (Hours: Mon-Sat 9 AM to 8 PM, Sun Closed. Location: Radiant Clinic, Central Plaza).
- Be extremely polite, helpful, clean, and concise. Never diagnose or prescribe medication; always direct them to our doctors.`;

// API: Doctor Chat
app.post("/api/doctor-chat", async (req, res) => {
  try {
    const { doctorKey, messageHistory, userMessage } = req.body;
    
    if (!doctorKey || !DOCTOR_PROFILES[doctorKey]) {
      return res.status(400).json({ error: "Invalid doctor key selected" });
    }

    const doctor = DOCTOR_PROFILES[doctorKey];
    
    // Validate API Key existence
    if (!process.env.GEMINI_API_KEY) {
      return res.json({ 
        reply: `Hello! I am ${doctor.name}. Our clinic chat system is currently in demo mode as the clinic's secure Gemini API Key is pending setup. I would love to answer your questions in person at Radiant Clinic! You can use our scheduling tab to reserve a time.` 
      });
    }

    // Prepare content structure
    // We map history to parts for safety
    const contents: any[] = [];
    
    // Add history
    if (Array.isArray(messageHistory)) {
      messageHistory.forEach((msg: any) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    
    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: doctor.instructions,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to generate doctor response", details: error.message });
  }
});

// API: Triage Assistant Chat
app.post("/api/receptionist-chat", async (req, res) => {
  try {
    const { userMessage, chatHistory } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        reply: "Welcome to Radiant Clinic! I am your assistant. Currently, my advanced AI systems are in preview mode. I can tell you that we have amazing medical, dental, physiotherapy, and stress management doctors ready to serve you! Please explore the tabs to book an appointment or browse our records."
      });
    }

    const contents: any[] = [];
    if (Array.isArray(chatHistory)) {
      chatHistory.forEach((msg: any) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }
    contents.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: RECEPTIONIST_INSTRUCTIONS,
        temperature: 0.5,
      }
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Receptionist Chat Error:", error);
    res.status(500).json({ error: "Failed to communicate with receptionist", details: error.message });
  }
});

// API: Generate AI Health Summary Report
app.post("/api/analyze-records", async (req, res) => {
  try {
    const { records, patientName } = req.body;

    if (!records || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({ error: "No records found to analyze" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        analysis: `### 🩺 AI Health Report: ${patientName || 'Valued Patient'}
*(Interactive AI Feature Preview)*

We found **${records.length}** health/appointment records on file.

1. **General Progress**: Patient continues to manage clinical consultations actively.
2. **Key Recommendations**: Ensure regular check-ins with Dr. Shazia Umar for general medicine tracking, and maintain positive oral hygiene under Dr. Zainab Kamal.
3. **Wellness Focus**: Engage in stress and relationship coaching to build balanced emotional resilience.

*Please secure your clinic Gemini API Key to enable deeper clinical symptom trend analyses.*`
      });
    }

    const prompt = `Analyze the following patient records for ${patientName || 'Patient'}. Provide a beautifully structured, elegant patient-friendly health summary report, highlighting general wellness advice, tracking progress, and suggesting any relevant clinic follow-ups with our specialists. Do not diagnose, but offer motivational health tracking insights.

Patient Records:
${JSON.stringify(records, null, 2)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are the clinical analytics engine of Radiant Dental and Medical Clinic. Your objective is to read appointment logs and basic care logs, and generate an elegant, encouraging, patient-friendly summary report with sections on 'Current Summary', 'Actionable Steps', and 'Recommended Specialist Checkups'. Use beautiful markdown formatting.",
        temperature: 0.3,
      }
    });

    res.json({ analysis: response.text });
  } catch (error: any) {
    console.error("Analysis Error:", error);
    res.status(500).json({ error: "Failed to generate health analysis", details: error.message });
  }
});

// Integration with Vite
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
