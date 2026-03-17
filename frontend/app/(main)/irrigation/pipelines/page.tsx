"use client";

import pipelinesData from "@/data/pipelines.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";

type Pipeline = { id: string; name: string; status: string; flowMeterId?: string | null };
export default function IrrigationPipelinesPage() {
  const columns: Column<Pipeline>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "name", header: "Pipeline", accessor: "name" },
    { id: "status", header: "Status", accessor: (r) => <Badge variant={r.status === "active" ? "success" : "warning"}>{r.status}</Badge> },
    { id: "flowMeter", header: "Flow Meter", accessor: (r) => r.flowMeterId ?? "—" },
  ];
  return (
    <DataTable
      data={pipelinesData as Pipeline[]}
      columns={columns}
      searchKeys={["name"]}
      keyExtractor={(r) => r.id}
    />
  );
}
