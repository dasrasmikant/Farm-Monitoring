"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface MapViewProps {
  title?: string;
  parcels?: { id: string; name: string; coordinates?: { lat: number; lng: number }[] }[];
  className?: string;
}

export function MapView({
  title = "Farm Map",
  parcels = [],
  className,
}: MapViewProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <MapPin className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-[300px] w-full overflow-hidden rounded-lg bg-muted">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 20px,
                hsl(var(--border)) 20px,
                hsl(var(--border)) 21px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 20px,
                hsl(var(--border)) 20px,
                hsl(var(--border)) 21px
              )`,
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded bg-background/90 px-4 py-2 text-sm font-medium text-muted-foreground shadow">
              Map view (mock) – No GIS integration
            </span>
          </div>
          {parcels.length > 0 && (
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              {parcels.slice(0, 4).map((p, i) => (
                <span
                  key={p.id}
                  className="rounded bg-primary/90 px-2 py-1 text-xs text-primary-foreground"
                  style={{
                    position: "absolute",
                    left: `${15 + i * 22}%`,
                    top: `${30 + (i % 2) * 35}%`,
                  }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
