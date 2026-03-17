import Link from "next/link";
import { notFound } from "next/navigation";
import treesData from "@/data/trees.json";
import fertilizerLogsData from "@/data/fertilizer-logs.json";
import pestReportsData from "@/data/pest-reports.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Droplets, Sprout, Bug } from "lucide-react";

export default async function PlantHealthTimelinePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tree = (treesData as { id: string; species: string }[]).find((t) => t.id === id);
  if (!tree) notFound();

  const fertEvents = (fertilizerLogsData as { treeId?: string; date: string; product: string }[]).filter(
    (f) => f.treeId === id
  );
  const pestEvents = (pestReportsData as { treeId?: string; date: string; pestType: string }[]).filter(
    (p) => p.treeId === id
  );

  const timeline = [
    ...fertEvents.map((e) => ({ type: "fertilizer" as const, date: e.date, label: e.product, icon: Sprout })),
    ...pestEvents.map((e) => ({ type: "pest" as const, date: e.date, label: e.pestType, icon: Bug })),
    { type: "water" as const, date: "2024-02-20", label: "Irrigation", icon: Droplets },
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <Link href={`/plant-health/profile/${id}`}>
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to {tree.species}
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>Activity timeline</CardTitle>
          <p className="text-sm text-muted-foreground">Plant {id}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timeline.length === 0 ? (
              <p className="text-muted-foreground">No activities recorded.</p>
            ) : (
              timeline.map((e, i) => (
                <div key={i} className="flex items-center gap-4 border-l-2 border-primary/30 pl-4">
                  <e.icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{e.label}</p>
                    <p className="text-sm text-muted-foreground">{e.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
