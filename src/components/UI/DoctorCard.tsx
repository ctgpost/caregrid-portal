
import { motion } from "framer-motion";
import { MapPin, Star, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  department: string;
  experience: number;
  rating: number;
  patients: number;
  location: string;
  availability: "available" | "unavailable" | "on-leave";
  image?: string;
  // Add missing properties
  email: string;
  phone: string;
  languages: string[];
  education: string[];
  gender: "male" | "female" | "other";
  address: string;
  bio: string;
  status: string;
  reviews: number;
};

interface DoctorCardProps {
  doctor: Doctor;
  onClick?: () => void;
  onBookAppointment?: (doctor: Doctor) => void;
  className?: string;
}

export function DoctorCard({ doctor, onClick, onBookAppointment, className }: DoctorCardProps) {
  const navigate = useNavigate();
  
  const availabilityStyles = {
    available: "bg-hospital-green/10 text-hospital-green",
    unavailable: "bg-hospital-red/10 text-hospital-red",
    "on-leave": "bg-hospital-orange/10 text-hospital-orange",
  };

  const handleViewProfile = () => {
    navigate(`/doctors/${doctor.id}`);
  };

  const handleBookAppointment = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click event
    if (onBookAppointment) {
      onBookAppointment(doctor);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={cn("glass-card p-5 cursor-pointer", className)}
      onClick={onClick || handleViewProfile}
    >
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center border">
          {doctor.image ? (
            <img 
              src={doctor.image} 
              alt={doctor.name} 
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-2xl text-gray-400">
              {doctor.name.charAt(0)}
            </span>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{doctor.name}</h3>
            <span className={cn("px-2 py-1 rounded-full text-xs", availabilityStyles[doctor.availability])}>
              {doctor.availability.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            {doctor.specialty}
          </p>
          <p className="text-xs text-hospital-blue font-medium mt-1">
            {doctor.department}
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
          <span className="text-xs text-gray-500">Experience</span>
          <span className="font-medium text-sm">{doctor.experience} yrs</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
          <span className="text-xs text-gray-500">Rating</span>
          <span className="font-medium text-sm flex items-center">
            {doctor.rating}
            <Star className="h-3 w-3 text-hospital-orange ml-1" fill="currentColor" />
          </span>
        </div>
        <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
          <span className="text-xs text-gray-500">Patients</span>
          <span className="font-medium text-sm flex items-center">
            {doctor.patients}
            <Users className="h-3 w-3 ml-1" />
          </span>
        </div>
      </div>
      
      <div className="flex items-center gap-1 mt-3 text-gray-500 text-xs">
        <MapPin className="h-3 w-3" />
        <span>{doctor.location}</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Button size="sm" variant="outline" onClick={handleViewProfile}>View Profile</Button>
        <Button 
          size="sm" 
          variant="default" 
          onClick={handleBookAppointment}
          disabled={doctor.availability !== "available"}
        >
          Book Appointment
        </Button>
      </div>
    </motion.div>
  );
}
