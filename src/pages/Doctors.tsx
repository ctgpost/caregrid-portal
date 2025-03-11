import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, Filter, BriefcaseMedical, Trash2, Edit, RefreshCw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DoctorCard, Doctor } from "@/components/UI/DoctorCard";
import { BookAppointmentDialog, AppointmentData } from "@/components/Doctors/BookAppointmentDialog";
import { ManageDoctorDialog } from "@/components/Doctors/ManageDoctorDialog";
import { useToast } from "@/hooks/use-toast";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const Doctors = () => {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isManageDoctorOpen, setIsManageDoctorOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState<string | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      const storedDoctors = localStorage.getItem('doctors');
      if (storedDoctors) {
        setDoctors(JSON.parse(storedDoctors));
      } else {
        setDoctors(mockDoctors);
        localStorage.setItem('doctors', JSON.stringify(mockDoctors));
      }
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" || doctor.availability === activeTab;
    
    const matchesDepartment = !selectedDepartment || doctor.department === selectedDepartment;
    
    return matchesSearch && matchesTab && matchesDepartment;
  });

  // Get unique departments for filtering
  const departments = [...new Set(doctors.map(doctor => doctor.department))];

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

  const handleAddDoctor = () => {
    setSelectedDoctor(null);
    setIsEditing(false);
    setIsManageDoctorOpen(true);
  };

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsEditing(true);
    setIsManageDoctorOpen(true);
  };

  const handleSaveDoctor = (doctorData: Doctor) => {
    if (isEditing) {
      // Update existing doctor
      const updatedDoctors = doctors.map(doc => 
        doc.id === doctorData.id ? doctorData : doc
      );
      setDoctors(updatedDoctors);
      localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
      
      toast({
        title: "Doctor Updated",
        description: `${doctorData.name}'s information has been updated.`,
      });
    } else {
      // Add new doctor
      const newDoctors = [...doctors, doctorData];
      setDoctors(newDoctors);
      localStorage.setItem('doctors', JSON.stringify(newDoctors));
      
      toast({
        title: "Doctor Added",
        description: `${doctorData.name} has been added to the system.`,
      });
    }
  };

  const handleDeleteDoctor = (id: string) => {
    const updatedDoctors = doctors.filter(doc => doc.id !== id);
    setDoctors(updatedDoctors);
    localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
    
    toast({
      title: "Doctor Removed",
      description: "The doctor has been removed from the system.",
    });
  };

  const resetFilters = () => {
    setSearchTerm("");
    setActiveTab("all");
    setSelectedDepartment(null);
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
        <Button 
          className="bg-hospital-blue hover:bg-hospital-blue/90" 
          onClick={handleAddDoctor}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Doctor
        </Button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex flex-col gap-4"
      >
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Find Doctors</CardTitle>
            <CardDescription>Filter and search for doctors by various criteria</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  className="pl-10 pr-4 py-2 w-full rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-hospital-blue/20"
                  placeholder="Search doctors by name, specialty, department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex gap-2 w-full sm:w-auto">
                <Select 
                  value={selectedDepartment || ""} 
                  onValueChange={(value) => setSelectedDepartment(value || null)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {(searchTerm || activeTab !== "all" || selectedDepartment) && (
                  <Button variant="outline" onClick={resetFilters} size="icon">
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full max-w-md mb-6">
            <TabsTrigger value="all">All Doctors</TabsTrigger>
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
                  <div key={doctor.id} className="relative group">
                    <DoctorCard 
                      doctor={doctor} 
                      onBookAppointment={handleBookAppointment}
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8 bg-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditDoctor(doctor);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="icon"
                              className="h-8 w-8 bg-white text-hospital-red"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Doctor</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to remove {doctor.name} from the system? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteDoctor(doctor.id)}
                                className="bg-hospital-red hover:bg-hospital-red/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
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
                  <div key={doctor.id} className="relative group">
                    <DoctorCard 
                      doctor={doctor}
                      onBookAppointment={handleBookAppointment}
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8 bg-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditDoctor(doctor);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="icon"
                              className="h-8 w-8 bg-white text-hospital-red"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Doctor</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to remove {doctor.name} from the system? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteDoctor(doctor.id)}
                                className="bg-hospital-red hover:bg-hospital-red/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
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
                  <div key={doctor.id} className="relative group">
                    <DoctorCard 
                      doctor={doctor}
                      onBookAppointment={handleBookAppointment}
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="icon"
                          className="h-8 w-8 bg-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditDoctor(doctor);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="icon"
                              className="h-8 w-8 bg-white text-hospital-red"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Doctor</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to remove {doctor.name} from the system? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteDoctor(doctor.id)}
                                className="bg-hospital-red hover:bg-hospital-red/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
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

      <ManageDoctorDialog
        isOpen={isManageDoctorOpen}
        onClose={() => setIsManageDoctorOpen(false)}
        onSave={handleSaveDoctor}
        doctor={selectedDoctor || undefined}
        isEditing={isEditing}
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
    availability: "available",
    email: "robert.chen@hospital.com",
    phone: "(123) 456-7890",
    languages: ["English", "Mandarin"],
    education: ["MD - Stanford University", "Cardiology Fellowship - Mayo Clinic"],
    gender: "male",
    address: "123 Medical Center Dr, Floor 3",
    bio: "Dr. Chen specializes in interventional cardiology with over 15 years of experience in treating complex cardiac conditions.",
    status: "active",
    reviews: 450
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
    availability: "unavailable",
    email: "sarah.williams@hospital.com",
    phone: "(234) 567-8901",
    languages: ["English", "Spanish"],
    education: ["MD - Harvard Medical School", "Neurology Residency - Johns Hopkins"],
    gender: "female",
    address: "123 Medical Center Dr, Floor 2",
    bio: "Dr. Williams is a board-certified neurologist specializing in neurodegenerative disorders and stroke treatment.",
    status: "active",
    reviews: 320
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
    availability: "available",
    email: "james.thompson@hospital.com",
    phone: "(345) 678-9012",
    languages: ["English"],
    education: ["MD - Yale School of Medicine", "Orthopedic Surgery Residency - UCLA"],
    gender: "male",
    address: "123 Medical Center Dr, Floor 1",
    bio: "Dr. Thompson specializes in sports medicine and joint replacement surgery with extensive experience in minimally invasive procedures.",
    status: "active",
    reviews: 580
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
    availability: "available",
    email: "lisa.martinez@hospital.com",
    phone: "(456) 789-0123",
    languages: ["English", "Spanish"],
    education: ["MD - University of California", "Pediatrics Residency - Boston Children's Hospital"],
    gender: "female",
    address: "123 Medical Center Dr, Children's Wing",
    bio: "Dr. Martinez is dedicated to providing comprehensive pediatric care with a focus on developmental pediatrics.",
    status: "active",
    reviews: 410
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
    availability: "on-leave",
    email: "michael.johnson@hospital.com",
    phone: "(567) 890-1234",
    languages: ["English", "French"],
    education: ["MD - Columbia University", "Dermatology Residency - NYU"],
    gender: "male",
    address: "123 Medical Center Dr, Floor 1",
    bio: "Dr. Johnson specializes in medical and cosmetic dermatology with expertise in skin cancer treatment.",
    status: "on-leave",
    reviews: 290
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
    availability: "unavailable",
    email: "jessica.kim@hospital.com",
    phone: "(678) 901-2345",
    languages: ["English", "Korean"],
    education: ["MD - University of Pennsylvania", "Psychiatry Residency - Mass General"],
    gender: "female",
    address: "123 Medical Center Dr, Floor 4",
    bio: "Dr. Kim specializes in mood disorders and anxiety with a holistic approach to mental health treatment.",
    status: "active",
    reviews: 180
  }
];

export default Doctors;
