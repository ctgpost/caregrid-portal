
import { motion } from "framer-motion";

export type Activity = {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "admission" | "discharge" | "appointment" | "surgery" | "prescription";
};

interface RecentActivityProps {
  activities: Activity[];
}

export function RecentActivity({ activities }: RecentActivityProps) {
  const getActivityTypeStyles = (type: Activity["type"]) => {
    switch (type) {
      case "admission":
        return "bg-hospital-blue/10 text-hospital-blue";
      case "discharge":
        return "bg-hospital-green/10 text-hospital-green";
      case "appointment":
        return "bg-hospital-orange/10 text-hospital-orange";
      case "surgery":
        return "bg-hospital-red/10 text-hospital-red";
      case "prescription":
        return "bg-hospital-gray/10 text-hospital-gray";
    }
  };
  
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className={`px-2 py-1 rounded-md text-xs font-medium ${getActivityTypeStyles(activity.type)}`}>
              {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{activity.title}</p>
              <p className="text-gray-500 text-xs truncate">{activity.description}</p>
            </div>
            <div className="text-gray-400 text-xs whitespace-nowrap">{activity.time}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
