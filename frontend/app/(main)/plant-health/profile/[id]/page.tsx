import Link from "next/link";
import { notFound } from "next/navigation";
import treesData from "@/data/trees.json";
import { Button } from "@/components/ui/button";
import { PlantHealthCard } from "@/components/plant-health/PlantHealthCard";
import { ArrowLeft } from "lucide-react";

type Tree = { id: string; species: string; healthStatus: string; growthStage: string };
export default async function PlantHealthProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tree = (treesData as Tree[]).find((t) => t.id === id);
  if (!tree) notFound();

  return (
    <div className="space-y-6">
      <Link href="/plant-health/list">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </Link>
      <PlantHealthCard
        id={tree.id}
        species={tree.species}
        healthStatus={tree.healthStatus}
        growthStage={tree.growthStage}
        waterUsage="120 L (last 7 days)"
        fertilizerHistory="NPK applied Feb 15"
        pestTreatment="None"
      />
    </div>
  );
}
