"use client";

import { useState } from "react";
import fertilizerLogsData from "@/data/fertilizer-logs.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { FormModal } from "@/components/ui/form-modal";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Log = { id: string; product: string; quantity: number; date: string; zoneId?: string; treeId?: string };
const logs = fertilizerLogsData as Log[];

export default function FertilizerApplicationPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const columns: Column<Log>[] = [
    { id: "date", header: "Date", accessor: "date" },
    { id: "product", header: "Product", accessor: "product" },
    { id: "quantity", header: "Qty", accessor: "quantity" },
    { id: "zone", header: "Zone/Tree", accessor: (r) => r.zoneId ?? r.treeId ?? "—" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setModalOpen(true)}>Bulk apply by zone</Button>
      </div>
      <DataTable data={logs} columns={columns} keyExtractor={(r) => r.id} />
      <FormModal open={modalOpen} onOpenChange={setModalOpen} title="Bulk apply fertilizer" submitLabel="Apply" onSubmit={() => setModalOpen(false)}>
        <div className="space-y-4">
          <div>
            <Label>Zone</Label>
            <Input placeholder="Select zone" />
          </div>
          <div>
            <Label>Product</Label>
            <Input placeholder="e.g. NPK 19:19:19" />
          </div>
          <div>
            <Label>Quantity (kg)</Label>
            <Input type="number" placeholder="0" />
          </div>
        </div>
      </FormModal>
    </div>
  );
}
