
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Doctor } from "@/components/UI/DoctorCard";
import { BookAppointmentDialog, AppointmentData } from "@/components/Doctors/BookAppointmentDialog";
import { ManageDoctorDialog } from "@/components/Doctors/ManageDoctorDialog";
import { DoctorsHeader } from "@/components/Doctors/DoctorsHeader";
import { SearchAndFilter } from "@/components/Doctors/SearchAndFilter";
import { DoctorList } from "@/components/Doctors/DoctorList";
import { useDoctors } from "@/hooks/useDoctors";
import { useToast } from "@/hooks/use-toast";

const Doctors = () => {
  const { 
    loading, 
    filteredDoctors, 
    searchTerm, 
    setSearchTerm,
    activeTab,
    setActiveTab,
    selectedDepartment,
    setSelectedDepartment,
    departments,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    resetFilters
  } = useDoctors();
  
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isManageDoctorOpen, setIsManageDoctorOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const hasActiveFilters = searchTerm !== "" || activeTab !== "all" || selectedDepartment !== null;

  const handleBookAppointment = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (appointmentData: AppointmentData) => {
    console.log("Appointment booked:", appointmentData);
    
    toast({
      title: "Appointment Booked",
      description: `Your appointment with ${selectedDoctor?.name} on ${appointmentData.date.toLocaleDateString()} at ${appointmentData.time} has been scheduled.`,
    });
  };

  const handleAddDoctor = () => {
    setSelectedDoctor(null);
    setIsEditing(false);
    setIsManageDoctorOpen(true);
  };

  const handleEditDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsEditing(true);
    setIsManageDoctorOpen(true);
  };

  const handleSaveDoctor = (doctorData: Doctor) => {
    if (isEditing) {
      // Update existing doctor
      updateDoctor(doctorData);
      
      toast({
        title: "Doctor Updated",
        description: `${doctorData.name}'s information has been updated.`,
      });
    } else {
      // Add new doctor
      addDoctor(doctorData);
      
      toast({
        title: "Doctor Added",
        description: `${doctorData.name} has been added to the system.`,
      });
    }
  };

  const handleDeleteDoctor = (id: string) => {
    deleteDoctor(id);
    
    toast({
      title: "Doctor Removed",
      description: "The doctor has been removed from the system.",
    });
  };

  return (
    <div className="space-y-6">
      <DoctorsHeader onAddDoctor={handleAddDoctor} />

      <SearchAndFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        departments={departments}
        selectedDepartment={selectedDepartment}
        setSelectedDepartment={setSelectedDepartment}
        resetFilters={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full max-w-md mb-6">
            <TabsTrigger value="all">All Doctors</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="unavailable">Unavailable</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-0">
            <DoctorList
              loading={loading}
              filteredDoctors={filteredDoctors}
              onBookAppointment={handleBookAppointment}
              onEditDoctor={handleEditDoctor}
              onDeleteDoctor={handleDeleteDoctor}
            />
          </TabsContent>
          
          <TabsContent value="available" className="mt-0">
            {!loading && filteredDoctors.length > 0 ? (
              <DoctorList
                loading={false}
                filteredDoctors={filteredDoctors}
                onBookAppointment={handleBookAppointment}
                onEditDoctor={handleEditDoctor}
                onDeleteDoctor={handleDeleteDoctor}
              />
            ) : (
              <div className="col-span-full flex items-center justify-center py-10">
                <div className="text-center">
                  <p className="text-gray-500 mb-2">No available doctors found.</p>
                  <Button 
                    variant="link" 
                    onClick={() => {
                      setSearchTerm("");
                      setActiveTab("all");
                    }}
                    className="text-hospital-blue"
                  >
                    Show all doctors
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="unavailable" className="mt-0">
            {!loading && filteredDoctors.length > 0 ? (
              <DoctorList
                loading={false}
                filteredDoctors={filteredDoctors}
                onBookAppointment={handleBookAppointment}
                onEditDoctor={handleEditDoctor}
                onDeleteDoctor={handleDeleteDoctor}
              />
            ) : (
              <div className="col-span-full flex items-center justify-center py-10">
                <div className="text-center">
                  <p className="text-gray-500 mb-2">No unavailable doctors found.</p>
                  <Button 
                    variant="link" 
                    onClick={() => {
                      setSearchTerm("");
                      setActiveTab("all");
                    }}
                    className="text-hospital-blue"
                  >
                    Show all doctors
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      <BookAppointmentDialog
        doctor={selectedDoctor}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onBookAppointment={handleBookingSubmit}
      />

      <ManageDoctorDialog
        isOpen={isManageDoctorOpen}
        onClose={() => setIsManageDoctorOpen(false)}
        onSave={handleSaveDoctor}
        doctor={selectedDoctor || undefined}
        isEditing={isEditing}
      />
    </div>
  );
};

export default Doctors;
