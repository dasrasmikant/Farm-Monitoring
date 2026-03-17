"use client";

import soilTestsData from "@/data/soil-tests.json";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

type SoilTest = { zoneId: string; nitrogen: number; phosphorus: number; potassium: number };
const tests = soilTestsData as SoilTest[];

export default function SoilDashboardPage() {
  const byZone = tests.reduce<Record<string, { n: number; p: number; k: number; count: number }>>(
    (acc, t) => {
      if (!acc[t.zoneId]) acc[t.zoneId] = { n: 0, p: 0, k: 0, count: 0 };
      acc[t.zoneId].n += t.nitrogen;
      acc[t.zoneId].p += t.phosphorus;
      acc[t.zoneId].k += t.potassium;
      acc[t.zoneId].count += 1;
      return acc;
    },
    {}
  );
  const data = Object.entries(byZone).map(([zone, v]) => ({
    zone: `Zone ${zone}`,
    nitrogen: Math.round(v.n / v.count),
    phosphorus: Math.round(v.p / v.count),
    potassium: Math.round(v.k / v.count),
  }));

  return (
    <div className="max-w-2xl">
      <ChartCard title="Nutrient trend per zone">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="zone" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Legend />
            <Bar dataKey="nitrogen" fill="hsl(var(--primary))" name="Nitrogen" radius={[4, 4, 0, 0]} />
            <Bar dataKey="phosphorus" fill="#8B7355" name="Phosphorus" radius={[4, 4, 0, 0]} />
            <Bar dataKey="potassium" fill="#6B8E23" name="Potassium" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
