
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, Calendar, LayoutGrid, Activity, Heart } from "lucide-react";
import { StatsCard } from "@/components/Dashboard/StatsCard";
import { RecentActivity, Activity as ActivityType } from "@/components/Dashboard/RecentActivity";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Mock data
  const recentActivities: ActivityType[] = [
    {
      id: "1",
      title: "New patient admission",
      description: "John Doe was admitted to ward 3B",
      time: "10 min ago",
      type: "admission",
    },
    {
      id: "2",
      title: "Patient discharged",
      description: "Jane Smith was discharged from ward 2A",
      time: "1 hour ago",
      type: "discharge",
    },
    {
      id: "3",
      title: "Appointment scheduled",
      description: "Dr. Robert scheduled an appointment with Emily Johnson",
      time: "2 hours ago",
      type: "appointment",
    },
    {
      id: "4",
      title: "Surgery completed",
      description: "Dr. Sarah completed knee surgery for patient #1245",
      time: "5 hours ago",
      type: "surgery",
    },
    {
      id: "5",
      title: "Prescription issued",
      description: "Dr. Mike issued prescription for David Williams",
      time: "6 hours ago",
      type: "prescription",
    },
  ];

  const stats = [
    {
      title: "Total Patients",
      value: "2,543",
      icon: Users,
      trend: "up" as const,
      trendValue: "8% from last month",
      color: "blue" as const,
    },
    {
      title: "Active Doctors",
      value: "120",
      icon: UserPlus,
      trend: "up" as const,
      trendValue: "4% from last month",
      color: "green" as const,
    },
    {
      title: "Today's Appointments",
      value: "48",
      icon: Calendar,
      trend: "down" as const,
      trendValue: "12% from yesterday",
      color: "orange" as const,
    },
    {
      title: "Departments",
      value: "12",
      icon: LayoutGrid,
      trend: "neutral" as const,
      trendValue: "Same as last month",
      color: "gray" as const,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl font-semibold"
        >
          Dashboard
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 text-sm"
        >
          <span className="text-gray-500">Today's Date:</span>
          <span className="font-medium">{new Date().toLocaleDateString("en-US", { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </motion.div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} className="glass-card p-6 h-[120px] animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/4"></div>
            </div>
          ))
        ) : (
          stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="glass-card p-6 col-span-1 lg:col-span-2"
        >
          <h3 className="text-lg font-semibold mb-4">Hospital Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-hospital-blue/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-hospital-blue/10 rounded-full">
                    <Activity className="h-5 w-5 text-hospital-blue" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Occupancy Rate</p>
                    <p className="text-xl font-medium">76%</p>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-full border-4 border-hospital-blue/30 flex items-center justify-center">
                  <span className="text-sm font-medium">76%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-hospital-green/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-hospital-green/10 rounded-full">
                    <Heart className="h-5 w-5 text-hospital-green" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Recovery Rate</p>
                    <p className="text-xl font-medium">92%</p>
                  </div>
                </div>
                <div className="h-12 w-12 rounded-full border-4 border-hospital-green/30 flex items-center justify-center">
                  <span className="text-sm font-medium">92%</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg flex flex-col">
              <h4 className="text-sm font-medium mb-3">Department Allocation</h4>
              <div className="space-y-3 flex-1">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Emergency</span>
                    <span className="font-medium">28%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-hospital-red" style={{ width: "28%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>ICU</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-hospital-blue" style={{ width: "35%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Surgery</span>
                    <span className="font-medium">22%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-hospital-orange" style={{ width: "22%" }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Pediatric</span>
                    <span className="font-medium">15%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-hospital-green" style={{ width: "15%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          {loading ? (
            <div className="glass-card p-6 animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-4"></div>
              {Array(5).fill(0).map((_, i) => (
                <div key={i} className="h-12 bg-gray-200 rounded mb-3"></div>
              ))}
            </div>
          ) : (
            <RecentActivity activities={recentActivities} />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
