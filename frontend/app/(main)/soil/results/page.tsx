"use client";

import soilTestsData from "@/data/soil-tests.json";
import { DataTable, type Column } from "@/components/ui/data-table";

type SoilTest = { id: string; zoneId: string; date: string; pH: number; nitrogen: number; phosphorus: number; potassium: number; organicCarbon: number };
const tests = soilTestsData as SoilTest[];

export default function SoilResultsPage() {
  const columns: Column<SoilTest>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "zoneId", header: "Zone", accessor: "zoneId" },
    { id: "date", header: "Date", accessor: "date" },
    { id: "pH", header: "pH", accessor: "pH" },
    { id: "nitrogen", header: "N", accessor: "nitrogen" },
    { id: "phosphorus", header: "P", accessor: "phosphorus" },
    { id: "potassium", header: "K", accessor: "potassium" },
    { id: "organicCarbon", header: "Organic C %", accessor: "organicCarbon" },
  ];

  return (
    <DataTable
      data={tests}
      columns={columns}
      searchKeys={["id", "zoneId"]}
      keyExtractor={(r) => r.id}
    />
  );
}
