export default function PlantHealthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Plant Health</h1>
        <p className="mt-1 text-sm text-muted-foreground">List, profiles and timelines</p>
      </header>
      {children}
    </div>
  );
}
