"use client";

import usersData from "@/data/users.json";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type User = { id: string; name: string; email: string; role: string };
export default function AdminUsersPage() {
  const columns: Column<User>[] = [
    { id: "id", header: "ID", accessor: "id" },
    { id: "name", header: "Name", accessor: "name" },
    { id: "email", header: "Email", accessor: "email" },
    {
      id: "role",
      header: "Role",
      accessor: (r) => (
        <Select defaultValue={r.role}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="manager">Manager</SelectItem>
            <SelectItem value="operator">Operator</SelectItem>
          </SelectContent>
        </Select>
      ),
    },
  ];
  return (
    <DataTable
      data={usersData as User[]}
      columns={columns}
      searchKeys={["name", "email"]}
      keyExtractor={(r) => r.id}
    />
  );
}
