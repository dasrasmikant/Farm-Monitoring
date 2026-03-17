export default function SoilLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Soil Profiling</h1>
        <p className="mt-1 text-sm text-muted-foreground">Samples, results, dashboard and recommendations</p>
      </header>
      {children}
    </div>
  );
}
