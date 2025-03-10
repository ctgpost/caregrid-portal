import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Filter, BriefcaseMedical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DoctorCard, Doctor } from "@/components/UI/DoctorCard";
import { BookAppointmentDialog, AppointmentData } from "@/components/Doctors/BookAppointmentDialog";
import { useToast } from "@/hooks/use-toast";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const Doctors = () => {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setDoctors(mockDoctors);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredDoctors = doctors.filter(doctor => 
    (activeTab === "all" || doctor.availability === activeTab) &&
    (doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.department.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleBookAppointment = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (appointmentData: AppointmentData) => {
    console.log("Appointment booked:", appointmentData);
    
    // In a real app, you would send this data to your backend
    // For now, we'll just show a success toast
    toast({
      title: "Appointment Booked",
      description: `Your appointment with ${selectedDoctor?.name} on ${appointmentData.date.toLocaleDateString()} at ${appointmentData.time} has been scheduled.`,
    });
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div className="flex items-center gap-3">
          <BriefcaseMedical className="h-6 w-6 text-hospital-blue" />
          <h1 className="text-2xl font-semibold">Doctors & Staff</h1>
        </div>
        <Button className="bg-hospital-blue hover:bg-hospital-blue/90">
          <Plus className="mr-2 h-4 w-4" />
          Add New Doctor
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
            placeholder="Search doctors by name, specialty, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="h-4 w-4" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full max-w-md mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="unavailable">Unavailable</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={i} className="glass-card p-5 h-[250px] animate-pulse">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-14 w-14 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      {Array(3).fill(0).map((_, j) => (
                        <div key={j} className="h-16 bg-gray-200 rounded"></div>
                      ))}
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
                    <div className="h-8 bg-gray-200 rounded w-full mt-3"></div>
                  </div>
                ))
              ) : filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id} 
                    doctor={doctor} 
                    onBookAppointment={handleBookAppointment}
                  />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-10">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">No doctors found matching your search.</p>
                    <Button 
                      variant="link" 
                      onClick={() => {
                        setSearchTerm("");
                        setActiveTab("all");
                      }}
                      className="text-hospital-blue"
                    >
                      Clear filters
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </TabsContent>
          
          <TabsContent value="available" className="mt-0">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {!loading && filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id} 
                    doctor={doctor}
                    onBookAppointment={handleBookAppointment}
                  />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-10">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">No available doctors found.</p>
                    <Button 
                      variant="link" 
                      onClick={() => {
                        setSearchTerm("");
                        setActiveTab("all");
                      }}
                      className="text-hospital-blue"
                    >
                      Show all doctors
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </TabsContent>
          
          <TabsContent value="unavailable" className="mt-0">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {!loading && filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <DoctorCard 
                    key={doctor.id} 
                    doctor={doctor}
                    onBookAppointment={handleBookAppointment}
                  />
                ))
              ) : (
                <div className="col-span-full flex items-center justify-center py-10">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">No unavailable doctors found.</p>
                    <Button 
                      variant="link" 
                      onClick={() => {
                        setSearchTerm("");
                        setActiveTab("all");
                      }}
                      className="text-hospital-blue"
                    >
                      Show all doctors
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          </TabsContent>
        </Tabs>
      </motion.div>

      <BookAppointmentDialog
        doctor={selectedDoctor}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onBookAppointment={handleBookingSubmit}
      />
    </div>
  );
};

// Mock data
const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Robert Chen",
    specialty: "Cardiologist",
    department: "Cardiology",
    experience: 15,
    rating: 4.8,
    patients: 1250,
    location: "Main Building, Floor 3",
    availability: "available"
  },
  {
    id: "2",
    name: "Dr. Sarah Williams",
    specialty: "Neurologist",
    department: "Neurology",
    experience: 12,
    rating: 4.9,
    patients: 980,
    location: "North Wing, Floor 2",
    availability: "unavailable"
  },
  {
    id: "3",
    name: "Dr. James Thompson",
    specialty: "Orthopedic Surgeon",
    department: "Orthopedics",
    experience: 18,
    rating: 4.7,
    patients: 1560,
    location: "South Wing, Floor 1",
    availability: "available"
  },
  {
    id: "4",
    name: "Dr. Lisa Martinez",
    specialty: "Pediatrician",
    department: "Pediatrics",
    experience: 10,
    rating: 4.9,
    patients: 1120,
    location: "Children's Wing, Floor 2",
    availability: "available"
  },
  {
    id: "5",
    name: "Dr. Michael Johnson",
    specialty: "Dermatologist",
    department: "Dermatology",
    experience: 14,
    rating: 4.6,
    patients: 890,
    location: "Main Building, Floor 1",
    availability: "on-leave"
  },
  {
    id: "6",
    name: "Dr. Jessica Kim",
    specialty: "Psychiatrist",
    department: "Psychiatry",
    experience: 8,
    rating: 4.8,
    patients: 650,
    location: "East Wing, Floor 4",
    availability: "unavailable"
  }
];

export default Doctors;
