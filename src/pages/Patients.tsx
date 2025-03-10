import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Patient } from "@/components/UI/PatientCard";
import { PatientList } from "@/components/Patients/PatientList";
import { useToast } from "@/hooks/use-toast";

const Patients = () => {
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<Patient[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setPatients(mockPatients);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAddPatient = (newPatient: Patient) => {
    setPatients(prev => [newPatient, ...prev]);
    toast({
      title: "Success",
      description: "New patient has been added successfully",
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <h1 className="text-2xl font-semibold">Patients</h1>
      <PatientList 
        patients={patients}
        loading={loading}
        onAddPatient={handleAddPatient}
      />
    </motion.div>
  );
};

// Mock data
const mockPatients: Patient[] = [
  {
    id: "1",
    name: "John Smith",
    age: 45,
    gender: "male",
    phone: "(123) 456-7890",
    email: "john.smith@example.com",
    status: "active",
    lastVisit: "May 15, 2023",
    condition: "Diabetes Type 2"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    age: 32,
    gender: "female",
    phone: "(234) 567-8901",
    email: "sarah.j@example.com",
    status: "discharged",
    lastVisit: "June 3, 2023"
  },
  {
    id: "3",
    name: "Michael Brown",
    age: 56,
    gender: "male",
    phone: "(345) 678-9012",
    email: "m.brown@example.com",
    status: "active",
    lastVisit: "July 7, 2023",
    condition: "Hypertension"
  },
  {
    id: "4",
    name: "Emily Wilson",
    age: 28,
    gender: "female",
    phone: "(456) 789-0123",
    email: "emily.wilson@example.com",
    status: "scheduled",
    lastVisit: "April 22, 2023"
  },
  {
    id: "5",
    name: "David Lee",
    age: 67,
    gender: "male",
    phone: "(567) 890-1234",
    email: "david.lee@example.com",
    status: "active",
    lastVisit: "July 18, 2023",
    condition: "Post-surgery recovery"
  },
  {
    id: "6",
    name: "Jessica Martinez",
    age: 39,
    gender: "female",
    phone: "(678) 901-2345",
    email: "j.martinez@example.com",
    status: "discharged",
    lastVisit: "May 30, 2023"
  }
];

export default Patients;
