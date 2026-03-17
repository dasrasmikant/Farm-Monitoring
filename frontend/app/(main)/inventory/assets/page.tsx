import assetsData from "@/data/assets.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pump, Gauge, Tank } from "lucide-react";

type Asset = { id: string; type: string; name: string; status: string; location?: string };
const assets = assetsData as Asset[];

const iconMap = { pump: Pump, sensor: Gauge, tank: Tank };

export default function AssetsPage() {
  const byType = assets.reduce<Record<string, Asset[]>>((acc, a) => {
    (acc[a.type] = acc[a.type] || []).push(a);
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      {Object.entries(byType).map(([type, items]) => {
        const Icon = iconMap[type as keyof typeof iconMap] ?? Gauge;
        return (
          <Card key={type}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 capitalize">
                <Icon className="h-5 w-5" />
                {type}s
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((a) => (
                  <div
                    key={a.id}
                    className="rounded-lg border p-4 flex flex-col gap-1"
                  >
                    <span className="font-medium">{a.name}</span>
                    <span className="text-sm text-muted-foreground">{a.location ?? "—"}</span>
                    <Badge variant="secondary" className="w-fit">{a.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
