"use client";

import fertilizerLogsData from "@/data/fertilizer-logs.json";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function FertilizerDashboardPage() {
  const byProduct = (fertilizerLogsData as { product: string; quantity: number }[]).reduce<
    Record<string, number>
  >((acc, l) => {
    acc[l.product] = (acc[l.product] || 0) + l.quantity;
    return acc;
  }, {});
  const data = Object.entries(byProduct).map(([name, value]) => ({ name, value }));

  return (
    <div className="max-w-2xl">
      <ChartCard title="Fertilizer consumption">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="name" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Quantity" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
