
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Edit, Calendar, Clock, Pill, FileText, Activity, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RecentActivity, Activity as ActivityType } from "@/components/Dashboard/RecentActivity";

type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  email: string;
  address: string;
  insurance: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  status: "active" | "discharged" | "scheduled";
  lastVisit: string;
  doctor: string;
  medicalHistory: string;
};

type Appointment = {
  id: string;
  date: string;
  time: string;
  doctor: string;
  department: string;
  status: "completed" | "scheduled" | "cancelled";
};

type Medication = {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate: string;
  prescribed: string;
  status: "active" | "completed" | "cancelled";
};

const PatientDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [activities, setActivities] = useState<ActivityType[]>([]);

  useEffect(() => {
    // Simulate API calls
    const timer = setTimeout(() => {
      const foundPatient = mockPatients.find(p => p.id === id);
      if (foundPatient) {
        setPatient(foundPatient);
        setAppointments(mockAppointments.filter(a => a.id.startsWith(id || "")));
        setMedications(mockMedications.filter(m => m.id.startsWith(id || "")));
        setActivities(mockActivities.filter(a => a.id.startsWith(id || "")));
      }
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [id]);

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

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-semibold mb-3">Patient Not Found</h2>
        <p className="text-gray-500 mb-6">The patient you're looking for does not exist or has been removed.</p>
        <Link to="/patients">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Patients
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
          <Link to="/patients">
            <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-2xl font-semibold">Patient Details</h1>
        </div>
        <Button className="bg-hospital-blue hover:bg-hospital-blue/90">
          <Edit className="mr-2 h-4 w-4" />
          Edit Patient
        </Button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="glass-card p-6 lg:col-span-1"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 bg-hospital-blue/10 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-hospital-blue" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{patient.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-xs">
                  ID: {patient.id}
                </Badge>
                <Badge 
                  className={`text-xs ${
                    patient.status === 'active' 
                      ? 'bg-hospital-green/10 text-hospital-green hover:bg-hospital-green/20' 
                      : patient.status === 'discharged'
                        ? 'bg-hospital-blue/10 text-hospital-blue hover:bg-hospital-blue/20'
                        : 'bg-hospital-orange/10 text-hospital-orange hover:bg-hospital-orange/20'
                  }`}
                >
                  {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                </Badge>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Age</p>
                <p className="text-sm font-medium">{patient.age} years</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Gender</p>
                <p className="text-sm font-medium">{patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Blood Type</p>
                <p className="text-sm font-medium">{patient.bloodType}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Last Visit</p>
                <p className="text-sm font-medium">{patient.lastVisit}</p>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-xs text-gray-500">Phone</p>
              <p className="text-sm font-medium">{patient.phone}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm font-medium">{patient.email}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Address</p>
              <p className="text-sm font-medium">{patient.address}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Insurance</p>
              <p className="text-sm font-medium">{patient.insurance}</p>
            </div>

            <Separator />

            <div>
              <p className="text-xs text-gray-500">Primary Doctor</p>
              <p className="text-sm font-medium">Dr. {patient.doctor}</p>
            </div>

            <div>
              <p className="text-xs text-gray-500">Allergies</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {patient.allergies.length > 0 ? (
                  patient.allergies.map((allergy, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {allergy}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-gray-400">No known allergies</p>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500">Conditions</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {patient.conditions.length > 0 ? (
                  patient.conditions.map((condition, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {condition}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-gray-400">No known conditions</p>
                )}
              </div>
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
                <Activity className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="appointments">
                <Calendar className="h-4 w-4 mr-2" />
                Appointments
              </TabsTrigger>
              <TabsTrigger value="medications">
                <Pill className="h-4 w-4 mr-2" />
                Medications
              </TabsTrigger>
              <TabsTrigger value="records">
                <FileText className="h-4 w-4 mr-2" />
                Medical Records
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <h3 className="text-lg font-medium">Medical History</h3>
              <p className="text-sm text-gray-600 whitespace-pre-line">{patient.medicalHistory}</p>
              
              <h3 className="text-lg font-medium mt-6">Recent Activity</h3>
              <RecentActivity activities={activities} />
            </TabsContent>

            <TabsContent value="appointments" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Appointments ({appointments.length})</h3>
                <Button>Schedule New</Button>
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
                          <p className="font-medium">{appointment.date}</p>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Clock className="h-3 w-3 mr-1" />
                            {appointment.time}
                          </div>
                          <p className="text-sm mt-1">Dr. {appointment.doctor} - {appointment.department}</p>
                        </div>
                      </div>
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
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No appointments found</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="medications" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Medications ({medications.length})</h3>
                <Button>Add Medication</Button>
              </div>
              
              {medications.length > 0 ? (
                <div className="space-y-3">
                  {medications.map((medication) => (
                    <div key={medication.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-hospital-orange/10 rounded-full">
                          <Pill className="h-5 w-5 text-hospital-orange" />
                        </div>
                        <div>
                          <p className="font-medium">{medication.name}</p>
                          <p className="text-xs text-gray-500 mt-1">{medication.dosage} - {medication.frequency}</p>
                          <p className="text-sm mt-1">{medication.startDate} to {medication.endDate}</p>
                          <p className="text-xs text-gray-500 mt-1">Prescribed by Dr. {medication.prescribed}</p>
                        </div>
                      </div>
                      <Badge 
                        className={
                          medication.status === 'active' 
                            ? 'bg-hospital-green/10 text-hospital-green hover:bg-hospital-green/20' 
                            : medication.status === 'completed'
                              ? 'bg-hospital-blue/10 text-hospital-blue hover:bg-hospital-blue/20'
                              : 'bg-hospital-red/10 text-hospital-red hover:bg-hospital-red/20'
                        }
                      >
                        {medication.status.charAt(0).toUpperCase() + medication.status.slice(1)}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No medications found</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="records" className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Medical Records</h3>
                <Button>Upload Document</Button>
              </div>
              
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No medical records are available</p>
                <Button variant="link" className="mt-2">
                  Upload documents
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

// Mock data
const mockPatients: Patient[] = [
  {
    id: "P1001",
    name: "John Smith",
    age: 45,
    gender: "male",
    phone: "(123) 456-7890",
    email: "john.smith@example.com",
    address: "123 Main St, Anytown, CA 94538",
    insurance: "Blue Cross Blue Shield",
    bloodType: "A+",
    allergies: ["Penicillin", "Sulfa"],
    conditions: ["Hypertension", "Type 2 Diabetes"],
    status: "active",
    lastVisit: "May 15, 2023",
    doctor: "Emily Watson",
    medicalHistory: "Patient has a history of hypertension and type 2 diabetes. Started insulin therapy in 2018. Underwent appendectomy in 2010.\n\nRecent blood work shows well-controlled glucose levels. Last HbA1c was 6.8%. Blood pressure consistently around 130/85 mmHg.\n\nRegular checkups scheduled every 3 months. Exercise regimen includes walking 30 minutes daily."
  },
  {
    id: "P1002",
    name: "Sarah Johnson",
    age: 32,
    gender: "female",
    phone: "(234) 567-8901",
    email: "sarah.j@example.com",
    address: "456 Oak St, Springfield, NY 10001",
    insurance: "Aetna",
    bloodType: "O-",
    allergies: ["Latex"],
    conditions: ["Asthma"],
    status: "discharged",
    lastVisit: "June 3, 2023",
    doctor: "Michael Chen",
    medicalHistory: "Patient has well-controlled asthma, uses albuterol inhaler as needed. Last asthma attack was 3 years ago.\n\nCompleted physical therapy for mild shoulder strain in 2022. No significant surgical history.\n\nRegular annual checkups with no major concerns. Maintains active lifestyle with swimming and yoga."
  }
];

const mockAppointments: Appointment[] = [
  {
    id: "P1001-A1",
    date: "June 24, 2023",
    time: "10:30 AM",
    doctor: "Emily Watson",
    department: "Endocrinology",
    status: "completed"
  },
  {
    id: "P1001-A2",
    date: "August 5, 2023",
    time: "2:15 PM",
    doctor: "Emily Watson",
    department: "Endocrinology",
    status: "completed"
  },
  {
    id: "P1001-A3",
    date: "November 12, 2023",
    time: "11:00 AM",
    doctor: "Emily Watson",
    department: "Endocrinology",
    status: "completed"
  },
  {
    id: "P1001-A4",
    date: "February 8, 2024",
    time: "9:45 AM",
    doctor: "Emily Watson",
    department: "Endocrinology",
    status: "scheduled"
  },
  {
    id: "P1002-A1",
    date: "June 3, 2023",
    time: "3:30 PM",
    doctor: "Michael Chen",
    department: "Pulmonology",
    status: "completed"
  },
  {
    id: "P1002-A2",
    date: "July 15, 2023",
    time: "10:00 AM",
    doctor: "Michael Chen",
    department: "Pulmonology",
    status: "cancelled"
  }
];

const mockMedications: Medication[] = [
  {
    id: "P1001-M1",
    name: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    startDate: "Jan 15, 2022",
    endDate: "Ongoing",
    prescribed: "Emily Watson",
    status: "active"
  },
  {
    id: "P1001-M2",
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    startDate: "Mar 10, 2022",
    endDate: "Ongoing",
    prescribed: "Emily Watson",
    status: "active"
  },
  {
    id: "P1001-M3",
    name: "Amoxicillin",
    dosage: "500mg",
    frequency: "Three times daily",
    startDate: "Sep 5, 2022",
    endDate: "Sep 15, 2022",
    prescribed: "Robert Johnson",
    status: "completed"
  },
  {
    id: "P1002-M1",
    name: "Albuterol Inhaler",
    dosage: "2 puffs",
    frequency: "As needed",
    startDate: "Feb 2, 2022",
    endDate: "Ongoing",
    prescribed: "Michael Chen",
    status: "active"
  }
];

const mockActivities: ActivityType[] = [
  {
    id: "P1001-AC1",
    title: "Scheduled appointment",
    description: "Follow-up with Dr. Emily Watson",
    time: "2 days ago",
    type: "appointment"
  },
  {
    id: "P1001-AC2",
    title: "Lab results received",
    description: "Blood glucose levels and HbA1c results",
    time: "1 week ago",
    type: "prescription"
  },
  {
    id: "P1001-AC3",
    title: "Medication renewed",
    description: "Metformin 500mg - 3 month supply",
    time: "2 weeks ago",
    type: "prescription"
  },
  {
    id: "P1002-AC1",
    title: "Discharged",
    description: "Discharged following pulmonary function tests",
    time: "3 weeks ago",
    type: "discharge"
  }
];

export default PatientDetails;
