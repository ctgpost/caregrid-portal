
import { useState } from "react";
import { X } from "lucide-react";
import { Doctor } from "../UI/DoctorCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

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
    doctor || {
      id: `D${Math.floor(1000 + Math.random() * 9000)}`,
      name: "",
      specialty: "",
      department: "",
      experience: 0,
      rating: 4.5,
      patients: 0,
      location: "",
      availability: "available",
      email: "",
      phone: "",
      languages: [],
      education: [],
      gender: "male",
      address: "",
      bio: "",
      status: "active",
      reviews: 0
    }
  );

  const departments = [
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "Psychiatry",
    "Oncology",
    "Gynecology",
    "Urology",
    "Ophthalmology"
  ];

  const specialties = {
    Cardiology: ["Cardiologist", "Cardiac Surgeon", "Interventional Cardiologist"],
    Neurology: ["Neurologist", "Neurosurgeon", "Neuro-radiologist"],
    Orthopedics: ["Orthopedic Surgeon", "Sports Medicine Specialist", "Spine Specialist"],
    Pediatrics: ["Pediatrician", "Pediatric Surgeon", "Neonatologist"],
    Dermatology: ["Dermatologist", "Cosmetic Dermatologist"],
    Psychiatry: ["Psychiatrist", "Child Psychiatrist", "Addiction Specialist"],
    Oncology: ["Oncologist", "Radiation Oncologist", "Surgical Oncologist"],
    Gynecology: ["Gynecologist", "Obstetrician", "Reproductive Endocrinologist"],
    Urology: ["Urologist", "Pediatric Urologist"],
    Ophthalmology: ["Ophthalmologist", "Retina Specialist", "Glaucoma Specialist"]
  };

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name*</Label>
              <Input
                id="name"
                value={formData.name || ""}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Dr. John Smith"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select 
                value={formData.gender} 
                onValueChange={(value) => handleChange("gender", value)}
              >
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department">Department*</Label>
              <Select 
                value={formData.department} 
                onValueChange={(value) => handleChange("department", value)}
                required
              >
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty*</Label>
              <Select 
                value={formData.specialty} 
                onValueChange={(value) => handleChange("specialty", value)}
                required
              >
                <SelectTrigger id="specialty">
                  <SelectValue placeholder="Select specialty" />
                </SelectTrigger>
                <SelectContent>
                  {formData.department && specialties[formData.department as keyof typeof specialties]
                    ? specialties[formData.department as keyof typeof specialties].map(spec => (
                        <SelectItem key={spec} value={spec}>
                          {spec}
                        </SelectItem>
                      ))
                    : Object.values(specialties).flat().map(spec => (
                        <SelectItem key={spec} value={spec}>
                          {spec}
                        </SelectItem>
                      ))
                  }
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="experience">Experience (years)</Label>
              <Input
                id="experience"
                type="number"
                min="0"
                value={formData.experience || ""}
                onChange={(e) => handleChange("experience", parseInt(e.target.value) || 0)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="patients">Patients Count</Label>
              <Input
                id="patients"
                type="number"
                min="0"
                value={formData.patients || ""}
                onChange={(e) => handleChange("patients", parseInt(e.target.value) || 0)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="availability">Availability</Label>
              <Select 
                value={formData.availability} 
                onValueChange={(value) => handleChange("availability", value)}
              >
                <SelectTrigger id="availability">
                  <SelectValue placeholder="Set availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="unavailable">Unavailable</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="doctor@hospital.com"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={formData.phone || ""}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="(123) 456-7890"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location || ""}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="Main Building, Floor 3"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio || ""}
              onChange={(e) => handleChange("bio", e.target.value)}
              placeholder="Doctor's biography and specialization details..."
              className="min-h-[100px]"
            />
          </div>
          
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
