import Link from "next/link";
import { notFound } from "next/navigation";
import parcelsData from "@/data/parcels.json";
import zonesData from "@/data/zones.json";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default async function ParcelDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const parcels = parcelsData as { id: string; name: string; area: number; zoneId: string }[];
  const parcel = parcels.find((p) => p.id === id);
  if (!parcel) notFound();
  const zone = zonesData.find((z) => z.id === parcel.zoneId);

  return (
    <div className="space-y-6">
      <Link href="/inventory/parcels">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Parcels
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>{parcel.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p><span className="font-medium">ID:</span> {parcel.id}</p>
          <p><span className="font-medium">Area:</span> {parcel.area} ha</p>
          <p><span className="font-medium">Zone:</span> {zone?.name ?? parcel.zoneId}</p>
        </CardContent>
      </Card>
    </div>
  );
}
