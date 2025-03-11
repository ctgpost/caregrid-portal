
import { useState, useEffect } from "react";
import { Doctor } from "@/components/UI/DoctorCard";
import { mockDoctors } from "@/data/mockDoctors";

export function useDoctors() {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      const storedDoctors = localStorage.getItem('doctors');
      if (storedDoctors) {
        setDoctors(JSON.parse(storedDoctors));
      } else {
        setDoctors(mockDoctors);
        localStorage.setItem('doctors', JSON.stringify(mockDoctors));
      }
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" || doctor.availability === activeTab;
    
    const matchesDepartment = !selectedDepartment || doctor.department === selectedDepartment;
    
    return matchesSearch && matchesTab && matchesDepartment;
  });

  // Get unique departments for filtering
  const departments = [...new Set(doctors.map(doctor => doctor.department))];

  const addDoctor = (doctorData: Doctor) => {
    const newDoctors = [...doctors, doctorData];
    setDoctors(newDoctors);
    localStorage.setItem('doctors', JSON.stringify(newDoctors));
    return doctorData;
  };

  const updateDoctor = (doctorData: Doctor) => {
    const updatedDoctors = doctors.map(doc => 
      doc.id === doctorData.id ? doctorData : doc
    );
    setDoctors(updatedDoctors);
    localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
    return doctorData;
  };

  const deleteDoctor = (id: string) => {
    const updatedDoctors = doctors.filter(doc => doc.id !== id);
    setDoctors(updatedDoctors);
    localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setActiveTab("all");
    setSelectedDepartment(null);
  };

  return {
    loading,
    doctors,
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
  };
}
