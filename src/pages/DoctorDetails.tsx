import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Edit, Calendar, Phone, Mail, MapPin, Briefcase, Award, Clock, Users, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { BookAppointmentDialog, AppointmentData } from "@/components/Doctors/BookAppointmentDialog";
import { useToast } from "@/hooks/use-toast";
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

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  image: string;
  gender: "male" | "female" | "other";
  phone: string;
  email: string;
  address: string;
  education: string[];
  experience: number;
  bio: string;
  schedule: {
    day: string;
    hours: string;
  }[];
  languages: string[];
  patients: number;
  rating: number;
  reviews: number;
  status: "active" | "on leave" | "not available";
  location: string;
  availability: "available" | "unavailable" | "on-leave";
};

type Appointment = {
  id: string;
  patientName: string;
  patientId: string;
  date: string;
  time: string;
  type: string;
  status: "completed" | "scheduled" | "cancelled";
};

type Review = {
  id: string;
  patientName: string;
  date: string;
  rating: number;
  comment: string;
};

const DoctorDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    // Simulate API calls
    const timer = setTimeout(() => {
      const foundDoctor = mockDoctors.find(d => d.id === id);
      if (foundDoctor) {
        setDoctor(foundDoctor);
        setAppointments(mockAppointments.filter(a => a.id.startsWith(id || "")));
        setReviews(mockReviews.filter(r => r.id.startsWith(id || "")));
      }
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [id]);

  const handleBookAppointment = () => {
    if (doctor && doctor.status === "active") {
      setIsBookingOpen(true);
    } else {
      toast({
        title: "Cannot Book Appointment",
        description: "This doctor is currently not available for new appointments.",
        variant: "destructive"
      });
    }
  };

  const handleBookingSubmit = (appointmentData: AppointmentData) => {
    // Create a new appointment
    const newAppointment: Appointment = {
      id: `${id}-A${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: appointmentData.patientName,
      patientId: `P${Math.floor(1000 + Math.random() * 9000)}`,
      date: appointmentData.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: appointmentData.time,
      type: appointmentData.appointmentType,
      status: "scheduled"
    };

    // Add to appointments list
    setAppointments(prev => [newAppointment, ...prev]);
    
    toast({
      title: "Appointment Booked",
      description: `Your appointment with ${doctor?.name} on ${appointmentData.date.toLocaleDateString()} at ${appointmentData.time} has been scheduled.`,
    });
  };

  const handleDeleteAppointment = (appointmentId: string) => {
    setAppointments(prev => prev.filter(app => app.id !== appointmentId));
    
    toast({
      title: "Appointment Deleted",
      description: "The appointment has been successfully cancelled.",
    });
  };

  const handleCancelAppointment = (appointmentId: string) => {
    setAppointments(prev => 
      prev.map(app => 
        app.id === appointmentId 
          ? { ...app, status: "cancelled" } 
          : app
      )
    );
    
    toast({
      title: "Appointment Cancelled",
      description: "The appointment has been marked as cancelled.",
    });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={`text-sm ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-gray-200 rounded"></div>
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
        </div>
        <div className="h-40 bg-gray-200 rounded"></div>
        <div className="h-60 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-semibold mb-3">Doctor Not Found</h2>
        <p className="text-gray-500 mb-6">The doctor you're looking for does not exist or has been removed.</p>
        <Link to="/doctors">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Doctors
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <Link to="/doctors">
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-semibold">Doctor Profile</h1>
        </div>
        <div className="flex gap-2">
          <Button className="bg-hospital-blue hover:bg-hospital-blue/90" onClick={handleBookAppointment}>
            <Calendar className="mr-2 h-4 w-4" />
            Book Appointment
          </Button>
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="glass-card p-6 lg:col-span-1"
        >
          <div className="flex flex-col items-center mb-6">
            <div className="h-24 w-24 rounded-full overflow-hidden mb-4 bg-hospital-blue/10 flex items-center justify-center">
              {doctor.image ? (
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
              ) : (
                <Users className="h-12 w-12 text-hospital-blue" />
              )}
            </div>
            <h2 className="text-xl font-semibold text-center">Dr. {doctor.name}</h2>
            <p className="text-sm text-gray-500 text-center mt-1">{doctor.specialty}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge 
                className={
                  doctor.status === 'active' 
                    ? 'bg-hospital-green/10 text-hospital-green hover:bg-hospital-green/20' 
                    : doctor.status === 'on leave'
                      ? 'bg-hospital-orange/10 text-hospital-orange hover:bg-hospital-orange/20'
                      : 'bg-hospital-red/10 text-hospital-red hover:bg-hospital-red/20'
                }
              >
                {doctor.status.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </Badge>
            </div>
            <div className="flex items-center gap-2 mt-3">
              {renderStars(doctor.rating)}
              <span className="text-sm text-gray-500">{doctor.rating.toFixed(1)} ({doctor.reviews} reviews)</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <Briefcase className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="text-sm font-medium">{doctor.department}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <Award className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Experience</p>
                <p className="text-sm font-medium">{doctor.experience} years</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <Users className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Patients</p>
                <p className="text-sm font-medium">{doctor.patients}+ patients</p>
              </div>
            </div>

            <Separator />

            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <Phone className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm font-medium">{doctor.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <Mail className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm font-medium">{doctor.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-hospital-blue/10 rounded-full">
                <MapPin className="h-4 w-4 text-hospital-blue" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm font-medium">{doctor.address}</p>
              </div>
            </div>

            <Separator />
            
            <div>
              <p className="text-xs text-gray-500 mb-2">Languages</p>
              <div className="flex flex-wrap gap-1">
                {doctor.languages.map((language, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {language}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2">Education</p>
              <ul className="text-sm space-y-1">
                {doctor.education.map((edu, index) => (
                  <li key={index} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-hospital-blue">
                    {edu}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <Tabs defaultValue="overview">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">
                <Briefcase className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="schedule">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule
              </TabsTrigger>
              <TabsTrigger value="appointments">
                <Clock className="h-4 w-4 mr-2" />
                Appointments
              </TabsTrigger>
              <TabsTrigger value="reviews">
                <Award className="h-4 w-4 mr-2" />
                Reviews
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">About</h3>
                <p className="text-sm text-gray-600 whitespace-pre-line">{doctor.bio}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="glass-card flex flex-col items-center justify-center p-6">
                  <div className="mb-2">
                    <Users className="h-6 w-6 text-hospital-blue" />
                  </div>
                  <p className="text-2xl font-bold">{doctor.patients}+</p>
                  <p className="text-sm text-gray-500">Patients</p>
                </div>
                <div className="glass-card flex flex-col items-center justify-center p-6">
                  <div className="mb-2">
                    <Calendar className="h-6 w-6 text-hospital-green" />
                  </div>
                  <p className="text-2xl font-bold">{doctor.experience}</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>
                <div className="glass-card flex flex-col items-center justify-center p-6">
                  <div className="mb-2">
                    <Award className="h-6 w-6 text-hospital-orange" />
                  </div>
                  <p className="text-2xl font-bold">{doctor.rating.toFixed(1)}</p>
                  <p className="text-sm text-gray-500">Rating</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-4">
              <h3 className="text-lg font-medium mb-4">Weekly Schedule</h3>
              <div className="space-y-3">
                {doctor.schedule.map((sch, index) => (
                  <div key={index} className="flex justify-between p-3 rounded-lg bg-gray-50">
                    <div className="font-medium">{sch.day}</div>
                    <div className="text-sm text-gray-500">{sch.hours}</div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="appointments" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Appointments ({appointments.length})</h3>
                <Button onClick={handleBookAppointment}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Appointment
                </Button>
              </div>
              
              {appointments.length > 0 ? (
                <div className="space-y-3">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-hospital-blue/10 rounded-full">
                          <Calendar className="h-5 w-5 text-hospital-blue" />
                        </div>
                        <div>
                          <p className="font-medium">{appointment.patientName}</p>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            {appointment.date} · {appointment.time}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">Patient ID: {appointment.patientId}</p>
                          <Badge variant="outline" className="mt-2 text-xs">{appointment.type}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          className={
                            appointment.status === 'completed' 
                              ? 'bg-hospital-green/10 text-hospital-green hover:bg-hospital-green/20' 
                              : appointment.status === 'scheduled'
                                ? 'bg-hospital-blue/10 text-hospital-blue hover:bg-hospital-blue/20'
                                : 'bg-hospital-red/10 text-hospital-red hover:bg-hospital-red/20'
                          }
                        >
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </Badge>
                        
                        {appointment.status === 'scheduled' && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleCancelAppointment(appointment.id)}
                          >
                            Cancel
                          </Button>
                        )}
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-hospital-red">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Appointment</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this appointment? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteAppointment(appointment.id)}
                                className="bg-hospital-red hover:bg-hospital-red/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No appointments found</p>
                  <Button variant="outline" className="mt-4" onClick={handleBookAppointment}>
                    Schedule an Appointment
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="reviews" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Patient Reviews ({reviews.length})</h3>
                <div className="flex items-center gap-2">
                  {renderStars(doctor.rating)}
                  <span className="text-sm font-medium">{doctor.rating.toFixed(1)}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-5 gap-2 mt-4 mb-6">
                <div className="col-span-1 text-center">
                  <div className="text-3xl font-bold">{doctor.rating.toFixed(1)}</div>
                  <div className="text-sm text-gray-500">{doctor.reviews} reviews</div>
                </div>
                <div className="col-span-4 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const percentage = Math.floor(reviews.filter(r => Math.floor(r.rating) === star).length / reviews.length * 100) || 0;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <div className="text-sm w-6">{star}</div>
                        <Progress value={percentage} className="h-2" />
                        <div className="text-sm text-gray-500 w-8">{percentage}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 rounded-lg bg-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">{review.patientName}</p>
                          <p className="text-xs text-gray-500">{review.date}</p>
                        </div>
                        <div>{renderStars(review.rating)}</div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Award className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No reviews yet</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      <BookAppointmentDialog
        doctor={doctor}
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
    id: "D1001",
    name: "Robert Johnson",
    specialty: "Cardiologist",
    department: "Cardiology",
    image: "",
    gender: "male",
    phone: "(123) 456-7890",
    email: "robert.johnson@hospital.com",
    address: "123 Medical Center, Suite 101",
    education: [
      "MD, Harvard Medical School",
      "Cardiology Fellowship, Mayo Clinic",
      "Board Certified in Cardiovascular Disease"
    ],
    experience: 15,
    bio: "Dr. Robert Johnson is a board-certified cardiologist with over 15 years of experience in treating various heart conditions. He specializes in interventional cardiology and has performed more than 1,000 cardiac catheterizations.\n\nDr. Johnson's approach focuses on preventive care and lifestyle modifications. He is dedicated to helping patients understand their heart conditions and developing personalized treatment plans.\n\nIn addition to his clinical work, Dr. Johnson is actively involved in research and has published numerous articles in leading medical journals on advances in cardiology.",
    schedule: [
      { day: "Monday", hours: "9:00 AM - 5:00 PM" },
      { day: "Tuesday", hours: "9:00 AM - 5:00 PM" },
      { day: "Wednesday", hours: "9:00 AM - 1:00 PM" },
      { day: "Thursday", hours: "9:00 AM - 5:00 PM" },
      { day: "Friday", hours: "9:00 AM - 3:00 PM" },
      { day: "Saturday", hours: "Not Available" },
      { day: "Sunday", hours: "Not Available" }
    ],
    languages: ["English", "Spanish", "French"],
    patients: 1500,
    rating: 4.8,
    reviews: 126,
    status: "active",
    location: "New York City",
    availability: "available"
  },
  {
    id: "D1002",
    name: "Emily Watson",
    specialty: "Endocrinologist",
    department: "Endocrinology",
    image: "",
    gender: "female",
    phone: "(234) 567-8901",
    email: "emily.watson@hospital.com",
    address: "123 Medical Center, Suite 205",
    education: [
      "MD, Johns Hopkins University",
      "Endocrinology Fellowship, Massachusetts General Hospital",
      "Board Certified in Endocrinology, Diabetes, and Metabolism"
    ],
    experience: 12,
    bio: "Dr. Emily Watson is a highly skilled endocrinologist who specializes in diabetes management, thyroid disorders, and hormonal imbalances. With 12 years of experience, she has helped thousands of patients effectively manage their endocrine conditions.\n\nDr. Watson takes a patient-centered approach to care, focusing on education and empowerment. She believes in partnering with her patients to develop comprehensive treatment strategies that fit their lifestyle.\n\nBeyond her clinical practice, Dr. Watson serves as an associate professor at the local medical school and frequently speaks at conferences on advances in diabetes management.",
    schedule: [
      { day: "Monday", hours: "8:30 AM - 4:30 PM" },
      { day: "Tuesday", hours: "8:30 AM - 4:30 PM" },
      { day: "Wednesday", hours: "8:30 AM - 4:30 PM" },
      { day: "Thursday", hours: "8:30 AM - 12:30 PM" },
      { day: "Friday", hours: "8:30 AM - 4:30 PM" },
      { day: "Saturday", hours: "Not Available" },
      { day: "Sunday", hours: "Not Available" }
    ],
    languages: ["English", "German"],
    patients: 1200,
    rating: 4.9,
    reviews: 98,
    status: "active",
    location: "Los Angeles",
    availability: "available"
  }
];

const mockAppointments: Appointment[] = [
  {
    id: "D1001-A1",
    patientName: "John Smith",
    patientId: "P1001",
    date: "Feb 1, 2024",
    time: "10:30 AM",
    type: "Check-up",
    status: "completed"
  },
  {
    id: "D1001-A2",
    patientName: "Mary Williams",
    patientId: "P1003",
    date: "Feb 5, 2024",
    time: "2:15 PM",
    type: "Consultation",
    status: "completed"
  },
  {
    id: "D1001-A3",
    patientName: "David Brown",
    patientId: "P1005",
    date: "Feb 8, 2024",
    time: "11:00 AM",
    type: "Follow-up",
    status: "scheduled"
  },
  {
    id: "D1002-A1",
    patientName: "John Smith",
    patientId: "P1001",
    date: "Feb 8, 2024",
    time: "9:45 AM",
    type: "Diabetes Management",
    status: "scheduled"
  },
  {
    id: "D1002-A2",
    patientName: "Sarah Johnson",
    patientId: "P1002",
    date: "Jan 25, 2024",
    time: "3:30 PM",
    type: "Thyroid Check",
    status: "completed"
  }
];

const mockReviews: Review[] = [
  {
    id: "D1001-R1",
    patientName: "John Smith",
    date: "January 15, 2024",
    rating: 5,
    comment: "Dr. Johnson is an exceptional cardiologist. He took the time to explain my condition in detail and answered all my questions. His expertise and bedside manner are outstanding."
  },
  {
    id: "D1001-R2",
    patientName: "Sarah Johnson",
    date: "December 10, 2023",
    rating: 4,
    comment: "Very professional and knowledgeable. Dr. Johnson provided a thorough examination and clear treatment plan. The only reason for 4 stars is the wait time was a bit long."
  },
  {
    id: "D1001-R3",
    patientName: "Michael Brown",
    date: "November 22, 2023",
    rating: 5,
    comment: "I've been seeing Dr. Johnson for 5 years now. He has helped me manage my heart condition effectively. I always feel well cared for and respected."
  },
  {
    id: "D1002-R1",
    patientName: "John Smith",
    date: "January 30, 2024",
    rating: 5,
    comment: "Dr. Watson is amazing! She helped me get my diabetes under control with a personalized treatment plan. She's very patient and explains everything clearly."
  },
  {
    id: "D1002-R2",
    patientName: "Emily Davis",
    date: "December 5, 2023",
    rating: 5,
    comment: "Excellent doctor who really listens. Dr. Watson doesn't rush appointments and makes sure you understand your condition and treatment options."
  }
];

export default DoctorDetails;
