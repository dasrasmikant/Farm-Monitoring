import zonesData from "@/data/zones.json";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FertilizerPlanningPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fertilizer plan by zone</CardTitle>
        <p className="text-sm text-muted-foreground">Mock planning view</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {(zonesData as { id: string; name: string }[]).map((z) => (
            <div key={z.id} className="flex items-center justify-between rounded border p-3">
              <span>{z.name}</span>
              <span className="text-sm text-muted-foreground">NPK 19:19:19 – Next: Mar 15</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
