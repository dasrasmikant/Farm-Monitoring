"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import zonesData from "@/data/zones.json";

export default function SoilSamplesPage() {
  const [zoneId, setZoneId] = useState("");
  const [date, setDate] = useState("");
  const [sampleId, setSampleId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock: just reset
    setZoneId("");
    setDate("");
    setSampleId("");
  };

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Soil Sample Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Sample ID</Label>
            <Input value={sampleId} onChange={(e) => setSampleId(e.target.value)} placeholder="S-001" />
          </div>
          <div>
            <Label>Zone</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={zoneId}
              onChange={(e) => setZoneId(e.target.value)}
            >
              <option value="">Select zone</option>
              {zonesData.map((z) => (
                <option key={z.id} value={z.id}>{z.name}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Date</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <Button type="submit">Submit Sample</Button>
        </form>
      </CardContent>
    </Card>
  );
}
