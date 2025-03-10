
import { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Doctor } from "./DoctorCard";
import { Patient } from "./PatientCard";

interface AppointmentFormProps {
  doctors: Doctor[];
  patients: Patient[];
  onSubmit: (data: AppointmentFormData) => void;
  className?: string;
}

export type AppointmentFormData = {
  doctorId: string;
  patientId: string;
  date: Date | undefined;
  time: string;
  type: string;
  notes: string;
};

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", 
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM"
];

const appointmentTypes = [
  "Regular Checkup", "Consultation", "Follow-up", 
  "Emergency", "Vaccination", "Procedure"
];

export function AppointmentForm({ doctors, patients, onSubmit, className }: AppointmentFormProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    doctorId: "",
    patientId: "",
    date: undefined,
    time: "",
    type: "",
    notes: "",
  });

  const handleChange = (key: keyof AppointmentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={cn("glass-card p-6", className)}>
      <h3 className="text-lg font-semibold mb-4">Schedule Appointment</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <label htmlFor="doctor" className="text-sm font-medium">Select Doctor</label>
          <Select 
            value={formData.doctorId} 
            onValueChange={(value) => handleChange("doctorId", value)}
          >
            <SelectTrigger id="doctor">
              <SelectValue placeholder="Select a doctor" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map(doctor => (
                <SelectItem key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="patient" className="text-sm font-medium">Select Patient</label>
          <Select 
            value={formData.patientId} 
            onValueChange={(value) => handleChange("patientId", value)}
          >
            <SelectTrigger id="patient">
              <SelectValue placeholder="Select a patient" />
            </SelectTrigger>
            <SelectContent>
              {patients.map(patient => (
                <SelectItem key={patient.id} value={patient.id}>
                  {patient.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Select Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.date && "text-muted-foreground"
                )}
              >
                <Calendar className="mr-2 h-4 w-4" />
                {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={formData.date}
                onSelect={(date) => handleChange("date", date)}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div className="space-y-2">
          <label htmlFor="time" className="text-sm font-medium">Select Time</label>
          <Select 
            value={formData.time} 
            onValueChange={(value) => handleChange("time", value)}
          >
            <SelectTrigger id="time">
              <SelectValue placeholder="Select time slot">
                <div className="flex items-center">
                  <Clock className="mr-2 h-4 w-4" />
                  {formData.time || "Select time slot"}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {timeSlots.map(time => (
                <SelectItem key={time} value={time}>
                  {time}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <label htmlFor="type" className="text-sm font-medium">Appointment Type</label>
        <Select 
          value={formData.type} 
          onValueChange={(value) => handleChange("type", value)}
        >
          <SelectTrigger id="type">
            <SelectValue placeholder="Select appointment type" />
          </SelectTrigger>
          <SelectContent>
            {appointmentTypes.map(type => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2 mb-6">
        <label htmlFor="notes" className="text-sm font-medium">Notes</label>
        <textarea
          id="notes"
          rows={3}
          className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-hospital-blue/20 resize-none"
          placeholder="Add any additional notes..."
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
        />
      </div>
      
      <div className="flex justify-end">
        <Button type="submit" className="bg-hospital-blue hover:bg-hospital-blue/90">
          Schedule Appointment
        </Button>
      </div>
    </form>
  );
}
