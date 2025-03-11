
import { Doctor } from "@/components/UI/DoctorCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DoctorStatsFormProps {
  formData: Partial<Doctor>;
  handleChange: (field: string, value: any) => void;
}

export function DoctorStatsForm({ formData, handleChange }: DoctorStatsFormProps) {
  return (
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
  );
}
