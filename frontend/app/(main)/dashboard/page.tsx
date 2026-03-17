import treesData from "@/data/trees.json";
import parcelsData from "@/data/parcels.json";
import waterUsageData from "@/data/water-usage.json";
import soilTestsData from "@/data/soil-tests.json";
import pestReportsData from "@/data/pest-reports.json";
import climateData from "@/data/climate.json";
import { StatCard } from "@/components/dashboard/StatCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import {
  TreeDeciduous,
  MapPin,
  Droplets,
  FlaskConical,
  Bug,
  Cloud,
} from "lucide-react";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { format } from "date-fns";

export default function DashboardPage() {
  const today = format(new Date(), "yyyy-MM-dd");
  const waterToday = waterUsageData
    .filter((w) => w.date === today)
    .reduce((sum, w) => sum + w.volume, 0) || 2350;
  const soilScore =
    soilTestsData.length > 0
      ? Math.round(
          soilTestsData.reduce((s, t) => s + (t.pH + t.nitrogen / 10 + t.phosphorus / 5 + t.potassium / 50) / 4,
            0
          ) / soilTestsData.length
        )
      : 72;
  const activePestAlerts = pestReportsData.filter((p) => p.status === "open").length;
  const climate = climateData.current as { temperature: number; humidity: number; rainfall: number; windSpeed: number };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Overview of your farm operations</p>
      </div>
      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Key metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard title="Total Trees" value={treesData.length} icon={TreeDeciduous} />
          <StatCard title="Total Land Parcels" value={parcelsData.length} icon={MapPin} />
          <StatCard title="Water Consumption Today (L)" value={waterToday} icon={Droplets} />
          <StatCard title="Soil Health Score" value={soilScore} description="0-100 scale" icon={FlaskConical} />
          <StatCard title="Active Pest Alerts" value={activePestAlerts} icon={Bug} />
          <StatCard
            title="Climate Conditions"
            value={`${climate.temperature}°C, ${climate.humidity}% humidity`}
            icon={Cloud}
          />
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Analytics</h2>
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <DashboardCharts
            waterUsage={waterUsageData}
            soilTests={soilTestsData}
            trees={treesData}
          />
        </div>
      </section>
    </div>
  );
}
