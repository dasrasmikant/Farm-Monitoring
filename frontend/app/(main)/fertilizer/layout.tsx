export default function FertilizerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Bio-Fertilizer & Manure</h1>
        <p className="mt-1 text-sm text-muted-foreground">Inventory, planning, application and dashboard</p>
      </header>
      {children}
    </div>
  );
}
