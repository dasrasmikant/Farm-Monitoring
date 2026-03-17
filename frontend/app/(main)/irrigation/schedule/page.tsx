"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { format, addDays } from "date-fns";

export default function IrrigationSchedulePage() {
  const mockEvents = [
    { zone: "z1", date: format(new Date(), "yyyy-MM-dd"), time: "06:00" },
    { zone: "z2", date: format(addDays(new Date(), 1), "yyyy-MM-dd"), time: "06:00" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Irrigation Schedule
        </CardTitle>
        <p className="text-sm text-muted-foreground">Mock calendar view</p>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border p-4">
          <div className="space-y-2">
            {mockEvents.map((e, i) => (
              <div key={i} className="flex items-center justify-between rounded bg-muted/50 px-3 py-2">
                <span>Zone {e.zone}</span>
                <span className="text-sm text-muted-foreground">{e.date} at {e.time}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
