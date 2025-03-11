
import { motion } from "framer-motion";
import { BriefcaseMedical, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DoctorsHeaderProps {
  onAddDoctor: () => void;
}

export function DoctorsHeader({ onAddDoctor }: DoctorsHeaderProps) {
  return (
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
        onClick={onAddDoctor}
      >
        <Plus className="mr-2 h-4 w-4" />
        Add New Doctor
      </Button>
    </motion.div>
  );
}
