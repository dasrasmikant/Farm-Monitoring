import climateData from "@/data/climate.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, CloudRain, Wind } from "lucide-react";

const current = (climateData as { current: { temperature: number; humidity: number; rainfall: number; windSpeed: number } }).current;

export default function ClimateDashboardPage() {
  const cards = [
    { title: "Temperature", value: `${current.temperature}°C`, icon: Thermometer },
    { title: "Humidity", value: `${current.humidity}%`, icon: Droplets },
    { title: "Rainfall", value: `${current.rainfall} mm`, icon: CloudRain },
    { title: "Wind Speed", value: `${current.windSpeed} km/h`, icon: Wind },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <Card key={c.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{c.title}</CardTitle>
            <c.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{c.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
