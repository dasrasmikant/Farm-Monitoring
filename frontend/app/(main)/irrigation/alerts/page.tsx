import { AlertCard } from "@/components/ui/alert-card";

const mockAlerts = [
  { id: "1", title: "Low flow", message: "Pipeline pl3 reported reduced flow.", severity: "warning" as const, date: "2024-03-02" },
  { id: "2", title: "Scheduled maintenance", message: "East Sprinkler under maintenance until 03-05.", severity: "info" as const, date: "2024-03-01" },
];

export default function IrrigationAlertsPage() {
  return (
    <div className="space-y-4">
      {mockAlerts.map((a) => (
        <AlertCard key={a.id} title={a.title} message={a.message} severity={a.severity} date={a.date} />
      ))}
    </div>
  );
}
