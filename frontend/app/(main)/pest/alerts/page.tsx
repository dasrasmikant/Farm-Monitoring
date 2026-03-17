import pestReportsData from "@/data/pest-reports.json";
import { AlertCard } from "@/components/ui/alert-card";

const openPests = (pestReportsData as { id: string; pestType: string; date: string; zoneId?: string }[]).filter(
  (p) => p.zoneId || true
).slice(0, 3);

export default function PestAlertsPage() {
  return (
    <div className="space-y-4">
      {openPests.map((p) => (
        <AlertCard
          key={p.id}
          title={p.pestType}
          message={`Reported on ${p.date}. Zone/Tree: ${p.zoneId ?? "—"}`}
          severity="warning"
          date={p.date}
        />
      ))}
    </div>
  );
}
