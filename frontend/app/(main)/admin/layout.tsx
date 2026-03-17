export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">Users, system config and alerts</p>
      </header>
      {children}
    </div>
  );
}
