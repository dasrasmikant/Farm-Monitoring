"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { ChartCard } from "./ChartCard";

/* Agriculture theme: green, earth brown, olive, warm accent */
const COLORS = [
  "hsl(var(--primary))",
  "hsl(25 42% 35%)",
  "hsl(80 35% 40%)",
  "hsl(30 50% 45%)",
];

interface DashboardChartsProps {
  waterUsage: { zoneId: string; date: string; volume: number }[];
  soilTests: { zoneId: string; nitrogen: number; phosphorus: number; potassium: number }[];
  trees: { healthStatus: string }[];
}

export function DashboardCharts({ waterUsage, soilTests, trees }: DashboardChartsProps) {
  const waterByZone = Object.entries(
    waterUsage.reduce<Record<string, number>>((acc, w) => {
      acc[w.zoneId] = (acc[w.zoneId] || 0) + w.volume;
      return acc;
    }, {})
  ).map(([name, volume]) => ({ name: `Zone ${name}`, volume }));

  const nutrientByZone = soilTests.reduce<Record<string, { n: number; p: number; k: number; count: number }>>(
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
  const soilNutrientData = Object.entries(nutrientByZone).map(([zone, v]) => ({
    zone: `Zone ${zone}`,
    nitrogen: Math.round(v.n / v.count),
    phosphorus: Math.round(v.p / v.count),
    potassium: Math.round(v.k / v.count),
  }));

  const healthCounts = trees.reduce<Record<string, number>>((acc, t) => {
    acc[t.healthStatus] = (acc[t.healthStatus] || 0) + 1;
    return acc;
  }, {});
  const plantHealthData = Object.entries(healthCounts).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
  }));

  return (
    <>
      <ChartCard title="Water Usage by Zone">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={waterByZone}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="name" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Bar dataKey="volume" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Soil Nutrient (avg per zone)">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={soilNutrientData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="zone" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="nitrogen" stroke={COLORS[0]} name="Nitrogen" strokeWidth={2} />
            <Line type="monotone" dataKey="phosphorus" stroke={COLORS[1]} name="Phosphorus" strokeWidth={2} />
            <Line type="monotone" dataKey="potassium" stroke={COLORS[2]} name="Potassium" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Plant Health Distribution">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={plantHealthData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {plantHealthData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </>
  );
}
