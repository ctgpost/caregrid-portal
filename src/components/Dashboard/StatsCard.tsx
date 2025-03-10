
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  color?: "blue" | "green" | "orange" | "red" | "gray";
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendValue,
  color = "blue",
}: StatsCardProps) {
  const colorClasses = {
    blue: "bg-hospital-blue/10 text-hospital-blue",
    green: "bg-hospital-green/10 text-hospital-green",
    orange: "bg-hospital-orange/10 text-hospital-orange",
    red: "bg-hospital-red/10 text-hospital-red",
    gray: "bg-hospital-gray/10 text-hospital-gray",
  };

  const trendColors = {
    up: "text-hospital-green",
    down: "text-hospital-red",
    neutral: "text-hospital-gray",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 overflow-hidden"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <AnimatePresence mode="wait">
            <motion.h3
              key={value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-2xl font-semibold"
            >
              {value}
            </motion.h3>
          </AnimatePresence>
          {description && <p className="text-gray-500 text-xs mt-1">{description}</p>}
          {trend && trendValue && (
            <p className={cn("text-xs font-medium mt-2 flex items-center", trendColors[trend])}>
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
            </p>
          )}
        </div>
        <div className={cn("p-3 rounded-full", colorClasses[color])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
