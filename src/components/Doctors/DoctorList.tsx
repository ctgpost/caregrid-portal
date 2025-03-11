
import { motion } from "framer-motion";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";
import { Doctor, DoctorCard } from "@/components/UI/DoctorCard";

interface DoctorListProps {
  loading: boolean;
  filteredDoctors: Doctor[];
  onBookAppointment: (doctor: Doctor) => void;
  onEditDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
}

export function DoctorList({
  loading,
  filteredDoctors,
  onBookAppointment,
  onEditDoctor,
  onDeleteDoctor
}: DoctorListProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  if (loading) {
    return (
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {Array(6).fill(0).map((_, i) => (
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
        ))}
      </motion.div>
    );
  }

  if (filteredDoctors.length === 0) {
    return (
      <div className="col-span-full flex items-center justify-center py-10">
        <div className="text-center">
          <p className="text-gray-500 mb-2">No doctors found matching your search.</p>
          <Button 
            variant="link" 
            onClick={() => {
              // This will be handled in the parent component
            }}
            className="text-hospital-blue"
          >
            Clear filters
          </Button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredDoctors.map((doctor) => (
        <div key={doctor.id} className="relative group">
          <DoctorCard 
            doctor={doctor} 
            onBookAppointment={onBookAppointment}
          />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-1">
              <Button 
                variant="outline" 
                size="icon"
                className="h-8 w-8 bg-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onEditDoctor(doctor);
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
                      onClick={() => onDeleteDoctor(doctor.id)}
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
      ))}
    </motion.div>
  );
}
