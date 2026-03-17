export default function ClimateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Climate Monitoring</h1>
        <p className="mt-1 text-sm text-muted-foreground">Dashboard, history and alerts</p>
      </header>
      {children}
    </div>
  );
}
