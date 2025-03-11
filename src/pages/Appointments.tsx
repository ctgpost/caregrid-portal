import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Clock, MapPin, Plus, User, Users } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { AppointmentForm, AppointmentFormData } from "@/components/UI/AppointmentForm";
import { Doctor } from "@/components/UI/DoctorCard";
import { Patient } from "@/components/UI/PatientCard";
import { toast } from "sonner";

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  location: string;
  date: string;
  time: string;
  type: string;
  status: "scheduled" | "completed" | "canceled" | "no-show";
}

const Appointments = () => {
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setAppointments(mockAppointments);
      setDoctors(mockDoctors);
      setPatients(mockPatients);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredAppointments = appointments.filter(appointment => {
    if (!date) return true;
    return appointment.date === format(date, "yyyy-MM-dd");
  });

  const handleCreateAppointment = (data: AppointmentFormData) => {
    console.log("Creating appointment:", data);
    
    // In a real app, you would send this data to your backend
    // For now, let's just show a toast notification
    toast.success("Appointment scheduled successfully!", {
      description: `Appointment scheduled for ${format(data.date!, "PPP")} at ${data.time}.`,
    });
    
    // You could also update the local state to show the new appointment
    const newAppointment: Appointment = {
      id: Math.random().toString(36).substring(2, 9),
      patientId: data.patientId,
      patientName: patients.find(p => p.id === data.patientId)?.name || "",
      doctorId: data.doctorId,
      doctorName: doctors.find(d => d.id === data.doctorId)?.name || "",
      location: doctors.find(d => d.id === data.doctorId)?.location || "",
      date: format(data.date!, "yyyy-MM-dd"),
      time: data.time,
      type: data.type,
      status: "scheduled"
    };
    
    setAppointments(prev => [...prev, newAppointment]);
  };

  const getStatusStyles = (status: Appointment["status"]) => {
    switch (status) {
      case "scheduled":
        return "bg-hospital-blue/10 text-hospital-blue";
      case "completed":
        return "bg-hospital-green/10 text-hospital-green";
      case "canceled":
        return "bg-hospital-red/10 text-hospital-red";
      case "no-show":
        return "bg-hospital-orange/10 text-hospital-orange";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <h1 className="text-2xl font-semibold">Appointments</h1>
        <Button className="bg-hospital-blue hover:bg-hospital-blue/90">
          <Plus className="mr-2 h-4 w-4" />
          Quick Appointment
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="order-2 lg:order-1 lg:col-span-2"
        >
          <div className="glass-card">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border-b">
              <h2 className="text-lg font-medium">Appointment List</h2>
              <div className="flex items-center mt-2 sm:mt-0">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                      size="sm"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      className={cn("p-3 pointer-events-auto")}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            
            <div className="p-0">
              {loading ? (
                <div className="p-4">
                  {Array(5).fill(0).map((_, i) => (
                    <div key={i} className="py-4 animate-pulse">
                      <div className="flex justify-between mb-2">
                        <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                        <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                      </div>
                      <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  ))}
                </div>
              ) : filteredAppointments.length > 0 ? (
                <div className="divide-y">
                  {filteredAppointments.map((appointment, index) => (
                    <motion.div
                      key={appointment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{appointment.patientName}</h3>
                          <span className={cn("px-2 py-1 rounded-full text-xs", getStatusStyles(appointment.status))}>
                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-gray-500 text-sm">{appointment.time}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <User className="h-4 w-4 text-hospital-blue" />
                          <span>{appointment.doctorName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                          <MapPin className="h-4 w-4 text-hospital-green" />
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                      
                      <div className="flex justify-end gap-2 mt-3">
                        <Button size="sm" variant="outline">Reschedule</Button>
                        <Button size="sm" variant="default">Check In</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <Calendar className="h-12 w-12 text-gray-300 mb-3" />
                  <h3 className="text-lg font-medium">No Appointments</h3>
                  <p className="text-gray-500 text-sm max-w-xs mt-1">
                    There are no appointments scheduled for this date. Select a different date or create a new appointment.
                  </p>
                  <Button className="mt-4" onClick={() => setDate(new Date())}>
                    View Today's Appointments
                  </Button>
                </div>
              )}
            </div>
            
            <div className="flex justify-between items-center p-4 border-t">
              <p className="text-gray-500 text-sm">
                Showing {filteredAppointments.length} appointments
              </p>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="order-1 lg:order-2"
        >
          <AppointmentForm 
            doctors={doctors} 
            patients={patients} 
            onSubmit={handleCreateAppointment} 
          />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="glass-card p-6 mt-6"
          >
            <h3 className="text-lg font-semibold mb-4">Today's Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 flex flex-col items-center">
                <Users className="h-8 w-8 text-hospital-blue mb-2" />
                <p className="text-gray-500 text-xs">Total Appointments</p>
                <p className="text-2xl font-medium">24</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 flex flex-col items-center">
                <Clock className="h-8 w-8 text-hospital-green mb-2" />
                <p className="text-gray-500 text-xs">Completed</p>
                <p className="text-2xl font-medium">18</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <h4 className="text-sm font-medium mb-3">Upcoming Next</h4>
              {loading ? (
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Emily Wilson</p>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <Clock className="h-3 w-3" />
                    <span>2:30 PM</span>
                    <span className="mx-1">•</span>
                    <span>Dr. Sarah Williams</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

// Update mockDoctors data with all required fields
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

// Mock data
const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientId: "1",
    patientName: "John Smith",
    doctorId: "1",
    doctorName: "Dr. Robert Chen",
    location: "Main Building, Floor 3",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "09:00 AM",
    type: "Regular Checkup",
    status: "scheduled"
  },
  {
    id: "2",
    patientId: "2",
    patientName: "Sarah Johnson",
    doctorId: "4",
    doctorName: "Dr. Lisa Martinez",
    location: "Children's Wing, Floor 2",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:30 AM",
    type: "Follow-up",
    status: "completed"
  },
  {
    id: "3",
    patientId: "3",
    patientName: "Michael Brown",
    doctorId: "3",
    doctorName: "Dr. James Thompson",
    location: "South Wing, Floor 1",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "01:00 PM",
    type: "Consultation",
    status: "canceled"
  },
  {
    id: "4",
    patientId: "4",
    patientName: "Emily Wilson",
    doctorId: "2",
    doctorName: "Dr. Sarah Williams",
    location: "North Wing, Floor 2",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "02:30 PM",
    type: "Regular Checkup",
    status: "scheduled"
  },
  {
    id: "5",
    patientId: "5",
    patientName: "David Lee",
    doctorId: "5",
    doctorName: "Dr. Michael Johnson",
    location: "Main Building, Floor 1",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "04:00 PM",
    type: "Consultation",
    status: "no-show"
  },
  {
    id: "6",
    patientId: "6",
    patientName: "Jessica Martinez",
    doctorId: "6",
    doctorName: "Dr. Jessica Kim",
    location: "East Wing, Floor 4",
    date: format(new Date(new Date().setDate(new Date().getDate() + 1)), "yyyy-MM-dd"),
    time: "11:00 AM",
    type: "Follow-up",
    status: "scheduled"
  }
];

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

export default Appointments;
