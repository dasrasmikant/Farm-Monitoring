import { AlertCard } from "@/components/ui/alert-card";

const mockAlerts = [
  { id: "1", title: "High temperature", message: "Max temp exceeded 35°C. Consider shade and irrigation.", severity: "warning" as const, date: "2024-03-02" },
  { id: "2", title: "Frost risk", message: "Low temp forecast for Mar 5. Protect sensitive crops.", severity: "info" as const, date: "2024-03-01" },
];

export default function ClimateAlertsPage() {
  return (
    <div className="space-y-4">
      {mockAlerts.map((a) => (
        <AlertCard key={a.id} title={a.title} message={a.message} severity={a.severity} date={a.date} />
      ))}
    </div>
  );
}
