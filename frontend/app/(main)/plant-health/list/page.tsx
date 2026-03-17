import Link from "next/link";
import treesData from "@/data/trees.json";
import fertilizerLogsData from "@/data/fertilizer-logs.json";
import pestReportsData from "@/data/pest-reports.json";
import { PlantHealthCard } from "@/components/plant-health/PlantHealthCard";

type Tree = { id: string; species: string; healthStatus: string; growthStage: string };
const trees = treesData as Tree[];
const fertLogs = fertilizerLogsData as { treeId?: string }[];
const pestReports = pestReportsData as { treeId?: string; status: string }[];

export default function PlantHealthListPage() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {trees.map((t) => {
        const hasFert = fertLogs.some((f) => f.treeId === t.id);
        const hasPest = pestReports.some((p) => p.treeId === t.id);
        return (
          <Link key={t.id} href={`/plant-health/profile/${t.id}`}>
            <PlantHealthCard
              id={t.id}
              species={t.species}
              healthStatus={t.healthStatus}
              growthStage={t.growthStage}
              waterUsage="Recent"
              fertilizerHistory={hasFert ? "Applied" : "—"}
              pestTreatment={hasPest ? "Treated" : "None"}
            />
          </Link>
        );
      })}
    </div>
  );
}
