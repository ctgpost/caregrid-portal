
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

type Department = {
  id: string;
  name: string;
  description: string;
  headDoctor: string;
  staffCount: number;
  location: string;
  status: "active" | "inactive";
};

const Departments = () => {
  const [loading, setLoading] = useState(true);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentDepartment, setCurrentDepartment] = useState<Department | null>(null);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setDepartments(mockDepartments);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredDepartments = departments.filter(dept => 
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddEdit = (department: Department | null) => {
    setCurrentDepartment(department);
    setDialogOpen(true);
  };

  const handleSave = () => {
    // In a real app, this would save to an API
    if (currentDepartment) {
      if (currentDepartment.id) {
        // Update existing
        setDepartments(prev => 
          prev.map(d => d.id === currentDepartment.id ? currentDepartment : d)
        );
        toast.success("Department updated successfully");
      } else {
        // Add new with generated ID
        const newDept = {
          ...currentDepartment,
          id: Math.random().toString(36).substr(2, 9)
        };
        setDepartments(prev => [...prev, newDept]);
        toast.success("Department added successfully");
      }
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
    toast.success("Department deleted successfully");
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <h1 className="text-2xl font-semibold">Departments</h1>
        <Button 
          onClick={() => handleAddEdit({
            id: "",
            name: "",
            description: "",
            headDoctor: "",
            staffCount: 0,
            location: "",
            status: "active"
          })}
          className="bg-hospital-blue hover:bg-hospital-blue/90"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add New Department
        </Button>
      </motion.div>

      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          className="pl-10 pr-4"
          placeholder="Search departments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {loading ? (
          Array(6).fill(0).map((_, i) => (
            <div key={i} className="glass-card p-5 h-[180px] animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
              <div className="h-8 bg-gray-200 rounded w-full mt-4"></div>
            </div>
          ))
        ) : filteredDepartments.length > 0 ? (
          filteredDepartments.map((dept) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-card p-5"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-lg">{dept.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  dept.status === 'active' ? 'bg-hospital-green/10 text-hospital-green' : 'bg-hospital-gray/10 text-hospital-gray'
                }`}>
                  {dept.status.charAt(0).toUpperCase() + dept.status.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{dept.description}</p>
              <div className="text-xs text-gray-500 space-y-1 mb-4">
                <div>Head: Dr. {dept.headDoctor}</div>
                <div>Staff: {dept.staffCount} people</div>
                <div>Location: {dept.location}</div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleAddEdit(dept)}
                >
                  <Pencil className="h-3 w-3 mr-1" />
                  Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 text-hospital-red border-hospital-red/20 hover:bg-hospital-red/10"
                  onClick={() => handleDelete(dept.id)}
                >
                  <Trash2 className="h-3 w-3 mr-1" />
                  Delete
                </Button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full flex items-center justify-center py-10">
            <div className="text-center">
              <p className="text-gray-500 mb-2">No departments found matching your search.</p>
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
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {currentDepartment?.id ? "Edit Department" : "Add New Department"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Name</label>
              <Input
                className="col-span-3"
                value={currentDepartment?.name || ""}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, name: e.target.value } : null
                )}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Description</label>
              <Input
                className="col-span-3"
                value={currentDepartment?.description || ""}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, description: e.target.value } : null
                )}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Head Doctor</label>
              <Input
                className="col-span-3"
                value={currentDepartment?.headDoctor || ""}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, headDoctor: e.target.value } : null
                )}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Staff Count</label>
              <Input
                className="col-span-3"
                type="number"
                value={currentDepartment?.staffCount || 0}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, staffCount: parseInt(e.target.value) || 0 } : null
                )}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Location</label>
              <Input
                className="col-span-3"
                value={currentDepartment?.location || ""}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, location: e.target.value } : null
                )}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <label className="text-right text-sm">Status</label>
              <select
                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={currentDepartment?.status || "active"}
                onChange={(e) => setCurrentDepartment(prev => 
                  prev ? { ...prev, status: e.target.value as 'active' | 'inactive' } : null
                )}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Mock data
const mockDepartments: Department[] = [
  {
    id: "dept-1",
    name: "Emergency Department",
    description: "Handles life-threatening conditions and provides immediate care for serious injuries and illnesses.",
    headDoctor: "Thomas Wilson",
    staffCount: 28,
    location: "Block A, Ground Floor",
    status: "active"
  },
  {
    id: "dept-2",
    name: "Cardiology",
    description: "Specializes in diagnosing and treating heart disorders and related conditions.",
    headDoctor: "Rebecca Johnson",
    staffCount: 22,
    location: "Block B, 2nd Floor",
    status: "active"
  },
  {
    id: "dept-3",
    name: "Orthopedics",
    description: "Focuses on injuries and diseases of the musculoskeletal system, including bones, joints, ligaments, tendons, and muscles.",
    headDoctor: "Michael Brown",
    staffCount: 18,
    location: "Block C, 1st Floor",
    status: "active"
  },
  {
    id: "dept-4",
    name: "Neurology",
    description: "Deals with disorders of the nervous system, including the brain, spinal cord, and peripheral nerves.",
    headDoctor: "Sarah Adams",
    staffCount: 15,
    location: "Block B, 3rd Floor",
    status: "active"
  },
  {
    id: "dept-5",
    name: "Pediatrics",
    description: "Provides medical care for infants, children, and adolescents.",
    headDoctor: "James Miller",
    staffCount: 24,
    location: "Block D, Ground Floor",
    status: "active"
  },
  {
    id: "dept-6",
    name: "Oncology",
    description: "Specializes in the diagnosis and treatment of cancer.",
    headDoctor: "Elizabeth Clark",
    staffCount: 20,
    location: "Block C, 2nd Floor",
    status: "inactive"
  }
];

export default Departments;
