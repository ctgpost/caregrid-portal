
import { Doctor } from "@/components/UI/DoctorCard";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface DoctorDepartmentFormProps {
  formData: Partial<Doctor>;
  handleChange: (field: string, value: any) => void;
  departments: string[];
  specialties: Record<string, string[]>;
}

export function DoctorDepartmentForm({ 
  formData, 
  handleChange, 
  departments, 
  specialties 
}: DoctorDepartmentFormProps) {
  return (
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
  );
}
