export interface Appointment {
  id: string;
  doctorKey: string;
  doctorName: string;
  service: string;
  date: string;
  time: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  symptoms: string;
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  doctorName: string;
  department: "Dental" | "General Medicine" | "Physiotherapy" | "Mental Health";
  diagnosis: string;
  prescription: string[];
  recommendations: string;
  attachmentName?: string;
}

export interface Message {
  id: string;
  sender: "user" | "doctor" | "assistant";
  text: string;
  timestamp: string;
}

export interface Doctor {
  key: string;
  name: string;
  title: string;
  credentials: string;
  image: string;
  department: string;
  specialties: string[];
  bio: string;
  availability: string;
}
