
import { Doctor } from "@/components/UI/DoctorCard";

export const initialDoctorData: Partial<Doctor> = {
  id: `D${Math.floor(1000 + Math.random() * 9000)}`,
  name: "",
  specialty: "",
  department: "",
  experience: 0,
  rating: 4.5,
  patients: 0,
  location: "",
  availability: "available",
  email: "",
  phone: "",
  languages: [],
  education: [],
  gender: "male",
  address: "",
  bio: "",
  status: "active",
  reviews: 0
};

export const departments = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "Dermatology",
  "Psychiatry",
  "Oncology",
  "Gynecology",
  "Urology",
  "Ophthalmology"
];

export const specialties: Record<string, string[]> = {
  Cardiology: ["Cardiologist", "Cardiac Surgeon", "Interventional Cardiologist"],
  Neurology: ["Neurologist", "Neurosurgeon", "Neuro-radiologist"],
  Orthopedics: ["Orthopedic Surgeon", "Sports Medicine Specialist", "Spine Specialist"],
  Pediatrics: ["Pediatrician", "Pediatric Surgeon", "Neonatologist"],
  Dermatology: ["Dermatologist", "Cosmetic Dermatologist"],
  Psychiatry: ["Psychiatrist", "Child Psychiatrist", "Addiction Specialist"],
  Oncology: ["Oncologist", "Radiation Oncologist", "Surgical Oncologist"],
  Gynecology: ["Gynecologist", "Obstetrician", "Reproductive Endocrinologist"],
  Urology: ["Urologist", "Pediatric Urologist"],
  Ophthalmology: ["Ophthalmologist", "Retina Specialist", "Glaucoma Specialist"]
};
