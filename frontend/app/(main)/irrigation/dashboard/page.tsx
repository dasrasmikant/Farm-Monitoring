"use client";

import waterUsageData from "@/data/water-usage.json";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function IrrigationDashboardPage() {
  const byZone = Object.entries(
    (waterUsageData as { zoneId: string; volume: number }[]).reduce<Record<string, number>>(
      (acc, w) => {
        acc[w.zoneId] = (acc[w.zoneId] || 0) + w.volume;
        return acc;
      },
      {}
    )
  ).map(([name, volume]) => ({ name: `Zone ${name}`, volume }));

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ChartCard title="Water consumption per zone">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byZone}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="name" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Bar dataKey="volume" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Volume (L)" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Water distribution per tree (mock)">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[{ name: "Tree 1", water: 120 }, { name: "Tree 2", water: 95 }, { name: "Tree 3", water: 110 }]}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="name" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Bar dataKey="water" fill="#6B8E23" radius={[4, 4, 0, 0]} name="L" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
