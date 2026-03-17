import soilTestsData from "@/data/soil-tests.json";
import zonesData from "@/data/zones.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCard } from "@/components/ui/alert-card";

type SoilTest = { zoneId: string; potassium: number; phosphorus: number; nitrogen: number };
const tests = soilTestsData as SoilTest[];

export default function SoilRecommendationsPage() {
  const byZone = tests.reduce<Record<string, { k: number; p: number; n: number; count: number }>>(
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

  const recommendations = Object.entries(byZone).flatMap(([zoneId, v]) => {
    const avgK = v.k / v.count;
    const avgP = v.p / v.count;
    const zoneName = zonesData.find((z) => z.id === zoneId)?.name ?? zoneId;
    const items: { title: string; message: string; severity: "info" | "warning" | "critical" }[] = [];
    if (avgK < 160) items.push({ title: "Low Potassium", message: `Zone ${zoneName} has average K of ${Math.round(avgK)}. Consider potassium application.`, severity: "warning" });
    if (avgP < 25) items.push({ title: "Low Phosphorus", message: `Zone ${zoneName} may need phosphorus supplementation.`, severity: "info" });
    return items;
  });

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Soil Recommendations</CardTitle>
          <p className="text-sm text-muted-foreground">Based on latest test results (mock)</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {recommendations.length === 0 ? (
            <p className="text-muted-foreground">No specific recommendations. Soil parameters are within range.</p>
          ) : (
            recommendations.map((r, i) => (
              <AlertCard key={i} title={r.title} message={r.message} severity={r.severity} />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
