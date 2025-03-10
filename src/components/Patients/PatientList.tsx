
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PatientCard, Patient } from "@/components/UI/PatientCard";
import { AddPatientDialog } from "./AddPatientDialog";

interface PatientListProps {
  patients: Patient[];
  loading: boolean;
  onAddPatient: (patient: Patient) => void;
}

export const PatientList = ({ patients, loading, onAddPatient }: PatientListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);

  const filteredPatients = patients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setShowAddDialog(true)} className="bg-hospital-blue hover:bg-hospital-blue/90">
            <Plus className="mr-2 h-4 w-4" />
            Add New Patient
          </Button>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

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
            <PatientCard key={patient.id} patient={patient} />
          ))
        ) : (
          <div className="col-span-full flex items-center justify-center py-10">
            <div className="text-center">
              <p className="text-gray-500 mb-2">No patients found matching your search.</p>
              <Button 
                variant="link" 
                onClick={() => setSearchTerm("")}
                className="text-hospital-blue"
              >
                Clear search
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
    </div>
  );
};
