
import { motion } from "framer-motion";
import { Phone, Mail, Calendar, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  phone: string;
  email: string;
  status: "active" | "discharged" | "scheduled";
  lastVisit: string;
  condition?: string;
  image?: string;
};

interface PatientCardProps {
  patient: Patient;
  onSchedule?: (patient: Patient) => void;
  onDelete?: (patientId: string) => void;
  className?: string;
}

export function PatientCard({ patient, onSchedule, onDelete, className }: PatientCardProps) {
  const navigate = useNavigate();
  
  const statusStyles = {
    active: "bg-hospital-green/10 text-hospital-green",
    discharged: "bg-hospital-gray/10 text-hospital-gray",
    scheduled: "bg-hospital-blue/10 text-hospital-blue",
  };

  const handleViewDetails = () => {
    navigate(`/patients/${patient.id}`);
  };
  
  const handleSchedule = () => {
    if (onSchedule) {
      onSchedule(patient);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn("glass-card p-5", className)}
    >
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center border">
          {patient.image ? (
            <img 
              src={patient.image} 
              alt={patient.name} 
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-2xl text-gray-400">
              {patient.name.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{patient.name}</h3>
            <span className={cn("px-2 py-1 rounded-full text-xs", statusStyles[patient.status])}>
              {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            {patient.age} yrs • {patient.gender.charAt(0).toUpperCase() + patient.gender.slice(1)}
          </p>
          {patient.condition && (
            <p className="text-xs text-hospital-red font-medium mt-1">
              {patient.condition}
            </p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="flex items-center gap-2 text-gray-600 text-xs">
          <Phone className="h-3 w-3" />
          <span>{patient.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 text-xs">
          <Mail className="h-3 w-3" />
          <span className="truncate">{patient.email}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 text-xs col-span-2">
          <Calendar className="h-3 w-3" />
          <span>Last visit: {patient.lastVisit}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mt-4">
        <Button size="sm" variant="outline" onClick={handleViewDetails}>View Details</Button>
        <Button size="sm" variant="default" onClick={handleSchedule}>Schedule</Button>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm" variant="destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Patient</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete {patient.name}? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={() => onDelete && onDelete(patient.id)}
                className="bg-hospital-red hover:bg-hospital-red/90"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </motion.div>
  );
}
