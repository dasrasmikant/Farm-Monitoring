"use client";

import pestReportsData from "@/data/pest-reports.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Badge } from "@/components/ui/badge";

type Report = { id: string; pestType: string; date: string; status: string; zoneId?: string; treeId?: string };
export default function PestMonitoringPage() {
  const columns: Column<Report>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "pestType", header: "Pest / Disease", accessor: "pestType" },
    { id: "date", header: "Date", accessor: "date" },
    { id: "location", header: "Zone / Tree", accessor: (r) => r.zoneId ?? r.treeId ?? "—" },
    { id: "status", header: "Status", accessor: (r) => <Badge variant={r.status === "open" ? "destructive" : "secondary"}>{r.status}</Badge> },
  ];
  return (
    <DataTable
      data={pestReportsData as Report[]}
      columns={columns}
      searchKeys={["pestType", "id"]}
      keyExtractor={(r) => r.id}
    />
  );
}
