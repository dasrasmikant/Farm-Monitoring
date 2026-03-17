"use client";

import { AlertCard } from "@/components/ui/alert-card";
import { DataTable, type Column } from "@/components/ui/data-table";

const mockAlerts = [
  { id: "1", title: "System backup", message: "Scheduled backup completed.", severity: "info" as const, date: "2024-03-03", module: "System" },
  { id: "2", title: "Sensor offline", message: "Soil sensor Z2 reported offline.", severity: "warning" as const, date: "2024-03-02", module: "Soil" },
];

type Alert = { id: string; title: string; message: string; severity: string; date: string; module?: string };
export default function AdminAlertsPage() {
  const columns: Column<Alert>[] = [
    { id: "date", header: "Date", accessor: "date" },
    { id: "title", header: "Title", accessor: "title" },
    { id: "module", header: "Module", accessor: (r) => r.module ?? "—" },
    { id: "severity", header: "Severity", accessor: "severity" },
  ];
  return (
    <div className="space-y-6">
      <DataTable data={mockAlerts as Alert[]} columns={columns} keyExtractor={(r) => r.id} />
      <div className="space-y-4">
        {mockAlerts.map((a) => (
          <AlertCard key={a.id} title={a.title} message={a.message} severity={a.severity as "info" | "warning" | "critical"} date={a.date} />
        ))}
      </div>
    </div>
  );
}
