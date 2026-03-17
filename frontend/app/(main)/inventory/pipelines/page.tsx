"use client";

import pipelinesData from "@/data/pipelines.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";

type Pipeline = { id: string; name: string; status: string; flowMeterId?: string | null };
const pipelines = pipelinesData as Pipeline[];

export default function PipelinesPage() {
  const columns: Column<Pipeline>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "name", header: "Name", accessor: "name" },
    {
      id: "status",
      header: "Status",
      accessor: (row) => (
        <Badge variant={row.status === "active" ? "success" : row.status === "maintenance" ? "warning" : "secondary"}>
          {row.status}
        </Badge>
      ),
    },
    {
      id: "flowMeter",
      header: "Flow Meter",
      accessor: (row) => row.flowMeterId ?? "—",
    },
  ];

  return (
    <DataTable
      data={pipelines}
      columns={columns}
      searchKeys={["name", "id"]}
      keyExtractor={(r) => r.id}
    />
  );
}
