"use client";

import climateData from "@/data/climate.json";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const history = (climateData as { history: { date: string; temperature: number; humidity: number; rainfall: number; windSpeed: number }[] }).history;

export default function ClimateHistoryPage() {
  return (
    <div className="max-w-3xl">
      <ChartCard title="Climate trends">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="date" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="temperature" stroke="hsl(var(--primary))" name="Temp °C" strokeWidth={2} />
            <Line type="monotone" dataKey="humidity" stroke="#6B8E23" name="Humidity %" strokeWidth={2} />
            <Line type="monotone" dataKey="rainfall" stroke="#3B82F6" name="Rainfall mm" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
