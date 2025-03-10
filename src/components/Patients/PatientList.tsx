
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PatientCard, Patient } from "@/components/UI/PatientCard";
import { AddPatientDialog } from "./AddPatientDialog";
import { PatientScheduleDialog } from "./PatientScheduleDialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

interface PatientListProps {
  patients: Patient[];
  loading: boolean;
  onAddPatient: (patient: Patient) => void;
  onDeletePatient: (patientId: string) => void;
}

export const PatientList = ({ 
  patients, 
  loading, 
  onAddPatient,
  onDeletePatient
}: PatientListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(prev => {
      if (prev.includes(status)) {
        return prev.filter(s => s !== status);
      } else {
        return [...prev, status];
      }
    });
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.status.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter.length === 0 || statusFilter.includes(patient.status);
    
    return matchesSearch && matchesStatus;
  });

  const handleSchedule = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowScheduleDialog(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            className="pl-10"
            placeholder="Search patients by name, condition, status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-gray-600"
              onClick={() => setSearchTerm("")}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowAddDialog(true)} className="bg-hospital-blue hover:bg-hospital-blue/90">
            <Plus className="mr-2 h-4 w-4" />
            Add New Patient
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={statusFilter.includes("active")}
                onCheckedChange={() => handleStatusFilterChange("active")}
              >
                Active
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={statusFilter.includes("discharged")}
                onCheckedChange={() => handleStatusFilterChange("discharged")}
              >
                Discharged
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={statusFilter.includes("scheduled")}
                onCheckedChange={() => handleStatusFilterChange("scheduled")}
              >
                Scheduled
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {statusFilter.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {statusFilter.map(status => (
            <Badge 
              key={status} 
              variant="outline"
              className="flex items-center gap-1"
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <X 
                className="h-3 w-3 cursor-pointer" 
                onClick={() => handleStatusFilterChange(status)}
              />
            </Badge>
          ))}
          {statusFilter.length > 0 && (
            <Button 
              variant="link" 
              size="sm" 
              className="h-6 px-2 text-xs"
              onClick={() => setStatusFilter([])}
            >
              Clear all
            </Button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="glass-card p-5 h-[230px] animate-pulse"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-14 w-14 bg-gray-200 rounded-full" />
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3" />
              <div className="h-4 bg-gray-200 rounded w-full mb-3" />
              <div className="h-8 bg-gray-200 rounded w-full mt-6" />
            </motion.div>
          ))
        ) : filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <PatientCard 
              key={patient.id} 
              patient={patient} 
              onSchedule={handleSchedule}
              onDelete={onDeletePatient}
            />
          ))
        ) : (
          <div className="col-span-full flex items-center justify-center py-10">
            <div className="text-center">
              <p className="text-gray-500 mb-2">No patients found matching your search.</p>
              <Button 
                variant="link" 
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter([]);
                }}
                className="text-hospital-blue"
              >
                Clear all filters
              </Button>
            </div>
          </div>
        )}
      </div>

      <AddPatientDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onSubmit={onAddPatient}
      />

      <PatientScheduleDialog
        open={showScheduleDialog}
        onOpenChange={setShowScheduleDialog}
        patient={selectedPatient}
      />
    </div>
  );
};
