"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import parcelsData from "@/data/parcels.json";
import zonesData from "@/data/zones.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapView } from "@/components/ui/map-view";
import { Plus } from "lucide-react";
import type { Parcel } from "@/types";

const parcels = parcelsData as Parcel[];

export default function ParcelsPage() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [zoneId, setZoneId] = useState("");

  const columns: Column<Parcel>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "name", header: "Name", accessor: "name" },
    { id: "area", header: "Area (ha)", accessor: "area" },
    {
      id: "zone",
      header: "Zone",
      accessor: (row) => zonesData.find((z) => z.id === row.zoneId)?.name ?? row.zoneId,
    },
  ];

  const handleAdd = () => {
    setName("");
    setArea("");
    setZoneId(zonesData[0]?.id ?? "");
    setModalOpen(true);
  };

  const handleSave = () => {
    // Mock: just close modal
    setModalOpen(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-end">
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Parcel
          </Button>
        </div>
        <DataTable
          data={parcels}
          columns={columns}
          searchKeys={["name", "id"]}
          keyExtractor={(r) => r.id}
          onRowClick={(r) => router.push(`/inventory/parcels/${r.id}`)}
        />
      </div>
      <div>
        <MapView parcels={parcels} />
      </div>
      <FormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Add Parcel"
        description="Create a new land parcel."
        submitLabel="Add"
        onSubmit={handleSave}
      >
        <div className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Parcel name" />
          </div>
          <div>
            <Label>Area (ha)</Label>
            <Input type="number" value={area} onChange={(e) => setArea(e.target.value)} placeholder="0" />
          </div>
          <div>
            <Label>Zone</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
            >
              {zonesData.map((z) => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))}
            </select>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
