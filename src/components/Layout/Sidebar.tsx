
import * as React from "react";
import { NavLink } from "react-router-dom";
import {
  Activity,
  Calendar,
  Home,
  Users,
  UserPlus,
  LayoutGrid,
  Settings,
  LogOut,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type SidebarProps = React.HTMLAttributes<HTMLDivElement> & {
  collapsed?: boolean;
  onToggle?: () => void;
};

export function Sidebar({ className, collapsed = false, onToggle, ...props }: SidebarProps) {
  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-white border-r border-gray-100 transition-all duration-300 ease-in-out shadow-sm",
        collapsed ? "w-[70px]" : "w-[240px]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between p-4 border-b">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-hospital-blue" />
            <span className="font-semibold text-lg">MediCare</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        <NavItem to="/" icon={Home} label="Dashboard" collapsed={collapsed} />
        <NavItem to="/patients" icon={Users} label="Patients" collapsed={collapsed} />
        <NavItem to="/doctors" icon={UserPlus} label="Doctors" collapsed={collapsed} />
        <NavItem to="/appointments" icon={Calendar} label="Appointments" collapsed={collapsed} />
        <NavItem to="/departments" icon={LayoutGrid} label="Departments" collapsed={collapsed} />
      </nav>

      <div className="p-4 border-t">
        <NavItem to="/settings" icon={Settings} label="Settings" collapsed={collapsed} />
        <div className={cn("flex items-center gap-3 py-2 px-3 mt-2 rounded-md text-gray-500 cursor-pointer hover:bg-gray-100 transition-colors")}>
          <LogOut className="h-5 w-5 min-w-5" />
          {!collapsed && <span>Log out</span>}
        </div>
      </div>
    </div>
  );
}

type NavItemProps = {
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  collapsed?: boolean;
};

function NavItem({ to, icon: Icon, label, collapsed }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 py-2 px-3 rounded-md transition-colors",
          isActive
            ? "bg-hospital-blue/10 text-hospital-blue font-medium"
            : "text-gray-500 hover:bg-gray-100"
        )
      }
    >
      <Icon className="h-5 w-5 min-w-5" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
}
