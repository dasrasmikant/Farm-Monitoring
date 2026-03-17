"use client";

import pestReportsData from "@/data/pest-reports.json";
import { DataTable, type Column } from "@/components/ui/data-table";

type Report = { id: string; pestType: string; date: string; status: string };
const treated = (pestReportsData as Report[]).filter((r) => r.status === "treated" || r.status === "resolved");

export default function PestTreatmentPage() {
  const columns: Column<Report>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "pestType", header: "Pest / Disease", accessor: "pestType" },
    { id: "date", header: "Date", accessor: "date" },
    { id: "status", header: "Status", accessor: "status" },
  ];
  return (
    <DataTable
      data={treated}
      columns={columns}
      keyExtractor={(r) => r.id}
      emptyMessage="No treatment records."
    />
  );
}
