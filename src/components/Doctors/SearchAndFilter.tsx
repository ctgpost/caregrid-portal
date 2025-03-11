
import { motion } from "framer-motion";
import { Search, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select";

interface SearchAndFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  departments: string[];
  selectedDepartment: string | null;
  setSelectedDepartment: (department: string | null) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;
}

export function SearchAndFilter({ 
  searchTerm, 
  setSearchTerm, 
  departments, 
  selectedDepartment, 
  setSelectedDepartment, 
  resetFilters,
  hasActiveFilters
}: SearchAndFilterProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="flex flex-col gap-4"
    >
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Find Doctors</CardTitle>
          <CardDescription>Filter and search for doctors by various criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                className="pl-10 pr-4 py-2 w-full rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-hospital-blue/20"
                placeholder="Search doctors by name, specialty, department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 w-full sm:w-auto">
              <Select 
                value={selectedDepartment || ""} 
                onValueChange={(value) => setSelectedDepartment(value || null)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Departments</SelectItem>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {hasActiveFilters && (
                <Button variant="outline" onClick={resetFilters} size="icon">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
