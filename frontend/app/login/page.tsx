"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (login(email, password)) {
      router.push("/dashboard");
    } else {
      setError("Please enter email and password.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="border-b border-border/80 bg-secondary px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-md items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight text-secondary-foreground sm:text-xl">
            Farm Management System
          </h1>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom_right,hsl(var(--primary)/0.08),hsl(var(--secondary)/0.06))]" />
        <Card className="w-full max-w-md border-border/80 shadow-lg">
          <CardHeader className="space-y-1 border-b border-border/60 bg-muted/30 pb-6">
            <CardTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Sign in
            </CardTitle>
            <CardDescription>Enter your credentials to access the admin panel</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="form-group">
                <Label htmlFor="email" className="form-label">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@farm.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 rounded-lg border-input"
                />
              </div>
              <div className="form-group">
                <Label htmlFor="password" className="form-label">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 rounded-lg border-input"
                />
              </div>
              {error && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                className="btn-admin h-11 w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
              >
                Sign in
              </Button>
            </form>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Mock login: any non-empty email and password will work.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
