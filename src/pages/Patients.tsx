
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PatientCard, Patient } from "@/components/UI/PatientCard";

const Patients = () => {
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setPatients(mockPatients);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <h1 className="text-2xl font-semibold">Patients</h1>
        <Button className="bg-hospital-blue hover:bg-hospital-blue/90">
          <Plus className="mr-2 h-4 w-4" />
          Add New Patient
        </Button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 items-center"
      >
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            className="pl-10 pr-4 py-2 w-full rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-hospital-blue/20"
            placeholder="Search patients by name, condition, status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="glass-card p-5 h-[230px] animate-pulse">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-14 w-14 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-full mt-6"></div>
            </div>
          ))
        ) : filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <PatientCard key={patient.id} patient={patient} />
          ))
        ) : (
          <div className="col-span-full flex items-center justify-center py-10">
            <div className="text-center">
              <p className="text-gray-500 mb-2">No patients found matching your search.</p>
              <Button 
                variant="link" 
                onClick={() => setSearchTerm("")}
                className="text-hospital-blue"
              >
                Clear search
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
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
