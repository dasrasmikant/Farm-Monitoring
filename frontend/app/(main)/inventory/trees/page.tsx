"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import treesData from "@/data/trees.json";
import parcelsData from "@/data/parcels.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import type { Tree } from "@/types";

const trees = treesData as Tree[];

export default function TreesPage() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const columns: Column<Tree>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "species", header: "Species", accessor: "species" },
    { id: "parcelId", header: "Parcel", accessor: "parcelId" },
    { id: "growthStage", header: "Growth Stage", accessor: "growthStage" },
    {
      id: "health",
      header: "Health",
      accessor: (row) => (
        <Badge
          variant={
            row.healthStatus === "healthy"
              ? "success"
              : row.healthStatus === "at-risk"
                ? "warning"
                : "destructive"
          }
        >
          {row.healthStatus}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Tree
        </Button>
      </div>
      <DataTable
        data={trees}
        columns={columns}
        searchKeys={["species", "id"]}
        keyExtractor={(r) => r.id}
        onRowClick={(r) => router.push(`/inventory/trees/${r.id}`)}
      />
      <FormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Add Tree"
        submitLabel="Add"
        onSubmit={() => setModalOpen(false)}
      >
        <div className="space-y-4">
          <div>
            <Label>Species</Label>
            <Input placeholder="e.g. Mango" />
          </div>
          <div>
            <Label>Parcel</Label>
            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
              {(parcelsData as { id: string; name: string }[]).map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Planting Date</Label>
            <Input type="date" />
          </div>
        </div>
      </FormModal>
    </div>
  );
}
