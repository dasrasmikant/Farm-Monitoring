export default function InventoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Farm Inventory</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage parcels, zones, trees, pipelines and assets</p>
      </header>
      {children}
    </div>
  );
}
