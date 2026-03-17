import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets, Sprout, Bug, Leaf } from "lucide-react";

interface PlantHealthCardProps {
  id: string;
  species: string;
  healthStatus: string;
  growthStage: string;
  waterUsage?: string;
  fertilizerHistory?: string;
  pestTreatment?: string;
}

export function PlantHealthCard({
  id,
  species,
  healthStatus,
  growthStage,
  waterUsage = "—",
  fertilizerHistory = "—",
  pestTreatment = "—",
}: PlantHealthCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <span className="font-medium">{species}</span>
        <Badge
          variant={
            healthStatus === "healthy"
              ? "success"
              : healthStatus === "at-risk"
                ? "warning"
                : "destructive"
          }
        >
          {healthStatus}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <Leaf className="h-4 w-4 text-muted-foreground" />
          <span>Growth: {growthStage}</span>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="h-4 w-4 text-muted-foreground" />
          <span>Water: {waterUsage}</span>
        </div>
        <div className="flex items-center gap-2">
          <Sprout className="h-4 w-4 text-muted-foreground" />
          <span>Fertilizer: {fertilizerHistory}</span>
        </div>
        <div className="flex items-center gap-2">
          <Bug className="h-4 w-4 text-muted-foreground" />
          <span>Pest: {pestTreatment}</span>
        </div>
      </CardContent>
    </Card>
  );
}
