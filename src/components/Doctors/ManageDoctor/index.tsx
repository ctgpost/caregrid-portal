
import { useState } from "react";
import { Doctor } from "@/components/UI/DoctorCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { DoctorBasicInfoForm } from "./DoctorBasicInfoForm";
import { DoctorDepartmentForm } from "./DoctorDepartmentForm";
import { DoctorStatsForm } from "./DoctorStatsForm";
import { DoctorContactForm } from "./DoctorContactForm";
import { departments, initialDoctorData, specialties } from "./DoctorFormData";

interface ManageDoctorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (doctor: Doctor) => void;
  doctor?: Doctor;
  isEditing: boolean;
}

export function ManageDoctorDialog({
  isOpen,
  onClose,
  onSave,
  doctor,
  isEditing
}: ManageDoctorDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Partial<Doctor>>(
    doctor || initialDoctorData
  );

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.specialty || !formData.department) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Cast as Doctor since we've checked required fields
    onSave(formData as Doctor);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
          <DialogDescription>
            {isEditing 
              ? "Update the doctor's information in the system."
              : "Fill out the form below to add a new doctor to the system."}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <DoctorBasicInfoForm 
            formData={formData} 
            handleChange={handleChange} 
          />
          
          <DoctorDepartmentForm 
            formData={formData} 
            handleChange={handleChange}
            departments={departments}
            specialties={specialties}
          />
          
          <DoctorStatsForm 
            formData={formData} 
            handleChange={handleChange} 
          />
          
          <DoctorContactForm 
            formData={formData} 
            handleChange={handleChange} 
          />
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {isEditing ? "Update Doctor" : "Add Doctor"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
