
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Mail, Phone, MapPin, Clock, FileText, UserCircle } from "lucide-react";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");
  
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold mb-4">My Profile</h1>
        
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="md:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Profile Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center text-center mb-6">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-lg bg-hospital-blue/10 text-hospital-blue">
                    AW
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-medium">Admin Wilson</h3>
                <p className="text-sm text-muted-foreground">Hospital Administrator</p>
                
                <Badge className="mt-3 bg-hospital-blue">Administrator</Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">admin@hospital.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">(123) 456-7890</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Administration Department</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Joined Jan 15, 2022</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid grid-cols-3 mb-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="activity">Recent Activity</TabsTrigger>
                  <TabsTrigger value="tasks">Tasks</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid gap-4 grid-cols-2">
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Patients Managed</p>
                      <p className="text-2xl font-medium">245</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Active Appointments</p>
                      <p className="text-2xl font-medium">18</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Departments Supervised</p>
                      <p className="text-2xl font-medium">3</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Staff Supervised</p>
                      <p className="text-2xl font-medium">12</p>
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border">
                    <h3 className="font-medium mb-2">About</h3>
                    <p className="text-sm text-muted-foreground">
                      Hospital administrator with over 5 years of experience in healthcare management.
                      Specializing in operational efficiency and staff coordination.
                    </p>
                  </div>
                </TabsContent>
                
                <TabsContent value="activity" className="space-y-4">
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className="bg-gray-100 p-2 rounded-full">
                          {i % 2 === 0 ? (
                            <UserCircle className="h-5 w-5 text-hospital-blue" />
                          ) : (
                            <FileText className="h-5 w-5 text-hospital-blue" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-medium">
                            {i % 2 === 0
                              ? "Updated patient records"
                              : "Approved department budget"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {i} hour{i > 1 ? "s" : ""} ago
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="tasks" className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Review monthly department reports</span>
                      </div>
                      <Badge variant="outline">Today</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Prepare staff evaluation forms</span>
                      </div>
                      <Badge variant="outline">Tomorrow</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span>Budget planning for Q3</span>
                      </div>
                      <Badge variant="outline">Next Week</Badge>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
