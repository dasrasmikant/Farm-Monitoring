"use client";

import fertilizerInventoryData from "@/data/fertilizer-inventory.json";
import { DataTable, type Column } from "@/components/ui/data-table";

type Item = { product: string; quantity: number; unit: string };
export default function FertilizerInventoryPage() {
  const columns: Column<Item>[] = [
    { id: "product", header: "Product", accessor: "product" },
    { id: "quantity", header: "Quantity", accessor: "quantity" },
    { id: "unit", header: "Unit", accessor: "unit" },
  ];
  return (
    <DataTable
      data={fertilizerInventoryData as Item[]}
      columns={columns}
      searchKeys={["product"]}
      keyExtractor={(r) => r.product}
    />
  );
}
