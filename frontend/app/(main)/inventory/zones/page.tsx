"use client";

import zonesData from "@/data/zones.json";
import parcelsData from "@/data/parcels.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

type Zone = { id: string; name: string; parcelIds: string[] };
const zones = zonesData as Zone[];

export default function ZonesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [parcelId, setParcelId] = useState("");
  const [zoneId, setZoneId] = useState("");

  const columns: Column<Zone>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "name", header: "Name", accessor: "name" },
    {
      id: "parcels",
      header: "Parcels",
      accessor: (row) => row.parcelIds.length,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>Assign zone to parcel</Button>
      </div>
      <DataTable
        data={zones}
        columns={columns}
        searchKeys={["name", "id"]}
        keyExtractor={(r) => r.id}
      />
      <FormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Assign Zone to Parcel"
        submitLabel="Assign"
        onSubmit={() => setModalOpen(false)}
      >
        <div className="space-y-4">
          <div>
            <Label>Parcel</Label>
            <Select value={parcelId} onValueChange={setParcelId}>
              <SelectTrigger>
                <SelectValue placeholder="Select parcel" />
              </SelectTrigger>
              <SelectContent>
                {(parcelsData as { id: string; name: string }[]).map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Zone</Label>
            <Select value={zoneId} onValueChange={setZoneId}>
              <SelectTrigger>
                <SelectValue placeholder="Select zone" />
              </SelectTrigger>
              <SelectContent>
                {zones.map((z) => (
                  <SelectItem key={z.id} value={z.id}>{z.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </FormModal>
    </div>
  );
}
