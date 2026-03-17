"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  FlaskConical,
  Droplets,
  Sprout,
  Bug,
  Leaf,
  Cloud,
  Settings,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

type SubItem = { href: string; label: string };

type NavItem =
  | { href: string; label: string; icon: React.ComponentType<{ className?: string }>; children?: never }
  | {
      href: string;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      children: SubItem[];
    };

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/inventory",
    label: "Farm Inventory",
    icon: Package,
    children: [
      { href: "/inventory/parcels", label: "Parcels" },
      { href: "/inventory/zones", label: "Zones" },
      { href: "/inventory/trees", label: "Trees" },
      { href: "/inventory/pipelines", label: "Pipelines" },
      { href: "/inventory/assets", label: "Assets" },
    ],
  },
  {
    href: "/soil",
    label: "Soil Profiling",
    icon: FlaskConical,
    children: [
      { href: "/soil/samples", label: "Samples" },
      { href: "/soil/results", label: "Results" },
      { href: "/soil/dashboard", label: "Dashboard" },
      { href: "/soil/recommendations", label: "Recommendations" },
    ],
  },
  {
    href: "/irrigation",
    label: "Water & Irrigation",
    icon: Droplets,
    children: [
      { href: "/irrigation/pipelines", label: "Pipelines" },
      { href: "/irrigation/dashboard", label: "Dashboard" },
      { href: "/irrigation/schedule", label: "Schedule" },
      { href: "/irrigation/alerts", label: "Alerts" },
    ],
  },
  {
    href: "/fertilizer",
    label: "Bio-Fertilizer & Manure",
    icon: Sprout,
    children: [
      { href: "/fertilizer/inventory", label: "Inventory" },
      { href: "/fertilizer/planning", label: "Planning" },
      { href: "/fertilizer/application", label: "Application" },
      { href: "/fertilizer/dashboard", label: "Dashboard" },
    ],
  },
  {
    href: "/pest",
    label: "Pest Management",
    icon: Bug,
    children: [
      { href: "/pest/monitoring", label: "Monitoring" },
      { href: "/pest/detection", label: "Detection" },
      { href: "/pest/treatment", label: "Treatment" },
      { href: "/pest/alerts", label: "Alerts" },
    ],
  },
  {
    href: "/plant-health",
    label: "Plant Health",
    icon: Leaf,
    children: [
      { href: "/plant-health/list", label: "List" },
      { href: "/plant-health/profile/1", label: "Profile" },
      { href: "/plant-health/timeline/1", label: "Timeline" },
    ],
  },
  {
    href: "/climate",
    label: "Climate Monitoring",
    icon: Cloud,
    children: [
      { href: "/climate/dashboard", label: "Dashboard" },
      { href: "/climate/history", label: "History" },
      { href: "/climate/alerts", label: "Alerts" },
    ],
  },
  {
    href: "/admin",
    label: "Admin",
    icon: Settings,
    children: [
      { href: "/admin/users", label: "Users" },
      { href: "/admin/system-config", label: "System Config" },
      { href: "/admin/alerts", label: "Alerts" },
    ],
  },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    navItems.forEach((item) => {
      if ("children" in item && item.children) {
        const isActive = pathname.startsWith(item.href) && item.href !== "/dashboard";
        initial[item.href] = isActive;
      }
    });
    return initial;
  });

  const toggleExpand = (href: string) => {
    setExpanded((prev) => ({ ...prev, [href]: !prev[href] }));
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          "flex w-56 flex-col border-r border-border/80 bg-card shadow-sm lg:w-64",
          "fixed inset-y-0 left-0 z-50 transform transition-transform duration-200 ease-out md:relative md:transform-none",
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/80 px-4 lg:px-4">
          <span className="font-semibold tracking-tight text-primary">Farm Management</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-accent-foreground md:hidden"
              aria-label="Close menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3 lg:p-3">
          {navItems.map((item) => {
            const hasChildren = "children" in item && item.children?.length;
            const isGroupActive = pathname.startsWith(item.href) && item.href !== "/dashboard";
            const isOpen = expanded[item.href] ?? (hasChildren ? isGroupActive : false);

            if (hasChildren && item.children) {
              return (
                <div key={item.href}>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.href)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      aria-expanded={isOpen}
                    >
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex flex-1 items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors",
                        isGroupActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </div>
                  {isOpen && (
                    <div className="ml-4 mt-0.5 space-y-0.5 border-l-2 border-border/80 pl-3">
                      {item.children.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={onClose}
                            className={cn(
                              "block rounded-md px-2 py-1.5 text-sm transition-colors",
                              isSubActive
                                ? "font-medium text-primary bg-primary/10"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                            )}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
