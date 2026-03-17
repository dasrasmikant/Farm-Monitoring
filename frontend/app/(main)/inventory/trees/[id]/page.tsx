import Link from "next/link";
import { notFound } from "next/navigation";
import treesData from "@/data/trees.json";
import parcelsData from "@/data/parcels.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

export default async function TreeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trees = treesData as { id: string; parcelId: string; zoneId: string; species: string; plantingDate: string; healthStatus: string; growthStage: string }[];
  const tree = trees.find((t) => t.id === id);
  if (!tree) notFound();
  const parcel = (parcelsData as { id: string; name: string }[]).find((p) => p.id === tree.parcelId);

  return (
    <div className="space-y-6">
      <Link href="/inventory/trees">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Trees
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Tree {tree.id}
            <Badge
              variant={
                tree.healthStatus === "healthy"
                  ? "success"
                  : tree.healthStatus === "at-risk"
                    ? "warning"
                    : "destructive"
              }
            >
              {tree.healthStatus}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p><span className="font-medium">Species:</span> {tree.species}</p>
          <p><span className="font-medium">Parcel:</span> {parcel?.name ?? tree.parcelId}</p>
          <p><span className="font-medium">Zone:</span> {tree.zoneId}</p>
          <p><span className="font-medium">Planting Date:</span> {tree.plantingDate}</p>
          <p><span className="font-medium">Growth Stage:</span> {tree.growthStage}</p>
        </CardContent>
      </Card>
    </div>
  );
}
