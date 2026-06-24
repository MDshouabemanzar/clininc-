import { Doctor, MedicalRecord } from "./types";

export const SERVICES = [
  {
    category: "General Medicine",
    icon: "HeartPulse",
    description: "Holistic care for chronic and acute medical conditions under expert supervision.",
    color: "from-teal-50 to-emerald-50",
    textCol: "text-emerald-800",
    items: [
      "Diabetes & Endocrine Problems",
      "Hypertension & Heart Disease Management",
      "Respiratory & Kidney Diseases",
      "Liver Disease & Gastric Disorders",
      "Migraine & Urinary Tract Infection (UTI) care"
    ]
  },
  {
    category: "Dental Care",
    icon: "Sparkles",
    description: "Premium aesthetic, restorative, and surgical dental procedures with pain-free technology.",
    color: "from-blue-50 to-teal-50",
    textCol: "text-teal-800",
    items: [
      "Dental Implants & Implantology",
      "Cosmetic Dentistry & Smile Reconstruction",
      "Root Canal Treatments (RCT)",
      "Oral Surgery & Tooth Extractions",
      "Gum Care & Routine Cleaning"
    ]
  },
  {
    category: "Physiotherapy",
    icon: "Activity",
    description: "Advanced physical rehabilitation, posture correction, and orthopedic restoration.",
    color: "from-emerald-50 to-green-50",
    textCol: "text-emerald-900",
    items: [
      "Orthopedic Rehab & Post-Surgical Recovery",
      "Sports Injury Management & Healing",
      "Postural Correction & Ergonomics Advice",
      "Joint Mobility & Muscle Stiffness relief",
      "DPT (KPMC) & BPT (CCS) custom therapy protocols"
    ]
  },
  {
    category: "Stress & Anxiety Management",
    icon: "Brain",
    description: "Compassionate counselling and mindfulness training for psychological and relationship harmony.",
    color: "from-purple-50 to-indigo-50",
    textCol: "text-indigo-800",
    items: [
      "Examination Pressure & Academic Stress",
      "Performance Anxiety & Public Speaking blocks",
      "Self Esteem & Body Image Issues",
      "Marital & Relationship Counselling",
      "Relaxation Techniques & Emotional Regulations"
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    key: "general_medicine",
    name: "Dr. Shazia Umar",
    title: "MBBS, MD (General Medicine)",
    credentials: "Resident at HAH Centenary Hospital, Jamia Hamdard",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
    department: "General Medicine",
    specialties: [
      "Diabetes", "Respiratory Diseases", "Heart Disease", "Kidney Diseases",
      "Liver Disease", "Hypertension", "Gastric Disorders", "UTIs", "Hormonal & Endocrine Problems", "Migraine"
    ],
    bio: "Dr. Shazia Umar is a highly dedicated Physician specializing in internal medicine. With comprehensive residency experience at HAH Centenary Hospital, she is highly regarded for her meticulous, evidence-based approach to chronic health conditions such as Diabetes, Hypertension, and complex endocrine issues.",
    availability: "Mon - Sat: 10:00 AM - 2:00 PM"
  },
  {
    key: "dental",
    name: "Dr. Zainab Kamal",
    title: "Implantologist & Dental Surgeon",
    credentials: "BDS (Jamia Millia Islamia), MDS (Maulana Azad Institute of Dental Sciences)",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300&h=300",
    department: "Dental Care",
    specialties: [
      "Dental Implants", "Cosmetic Reconstruction", "Oral Surgery", "MDS Orthodontics", "Root Canal Therapy"
    ],
    bio: "Dr. Zainab Kamal is a leading dental specialist. Combining training from Jamia Millia Islamia and the highly prestigious Maulana Azad Institute of Dental Sciences, she delivers exceptionally precise restorative and aesthetic dental treatments with a gentle touch.",
    availability: "Mon - Sat: 4:00 PM - 8:00 PM"
  },
  {
    key: "physio",
    name: "Dr. Shweta Singh (PT)",
    title: "Physiotherapist",
    credentials: "DPT (KPMC), BPT (CCS University)",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300",
    department: "Physiotherapy",
    specialties: [
      "Orthopedic Rehabilitation", "Sports Physical Therapy", "Post-surgical Care", "Postural Correction"
    ],
    bio: "Dr. Shweta Singh is a certified physical therapist specialized in recovery mechanics. With clinical foundations from KPMC and CCS University, she tailors movement recovery programs that help patients regain pain-free functional range and active lifestyles.",
    availability: "Mon - Sat: 11:00 AM - 5:00 PM"
  },
  {
    key: "counsellor",
    name: "Wellness & Relationship Counsellor",
    title: "Therapist & Relationship coach",
    credentials: "Specialized in Cognitive Behavioral Therapy & Emotional Regulation",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300",
    department: "Stress & Anxiety Management",
    specialties: [
      "Academic Examination Pressure", "Performance Anxiety", "Relationship Harmony", "Mindfulness Training"
    ],
    bio: "Our lead wellness consultant is devoted to mental health. Focusing on actionable stress reduction, CBT exercises, relaxation skills, and marital counseling, they provide a peaceful, confidential harbor for patients seeking to restore emotional balance.",
    availability: "Mon - Sat: 3:00 PM - 7:00 PM"
  }
];

export const INITIAL_RECORDS: MedicalRecord[] = [
  {
    id: "rec_1",
    date: "2026-05-12",
    doctorName: "Dr. Zainab Kamal",
    department: "Dental",
    diagnosis: "Incipient dental caries (lower right first molar) and mild gingivitis.",
    prescription: [
      "Sensodyne ProNamel toothpaste (twice daily)",
      "Listerine Antiseptic mouthwash (after meals)",
      "Schedule follow-up composite restoration"
    ],
    recommendations: "Limit acidic and sugary beverages. Practice flossing daily between molars. Patient showed good compliance with treatment plan.",
    attachmentName: "Dental_XRay_Report.pdf"
  },
  {
    id: "rec_2",
    date: "2026-06-02",
    doctorName: "Dr. Shazia Umar",
    department: "General Medicine",
    diagnosis: "Essential Hypertension - borderline Grade 1. HbA1c is 5.8% (Pre-diabetic zone).",
    prescription: [
      "Telmisartan 40mg (once daily in morning)",
      "Metformin 500mg SR (once daily with dinner)"
    ],
    recommendations: "Maintain low-sodium diet (<1500mg sodium daily). 30 mins moderate walk daily. Recheck blood pressure twice weekly and log in Patient Portal.",
    attachmentName: "Lab_Panel_HbA1c.pdf"
  }
];
