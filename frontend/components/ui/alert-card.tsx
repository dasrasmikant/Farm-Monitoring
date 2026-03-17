import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertCardProps {
  title: string;
  message: string;
  severity?: "info" | "warning" | "critical";
  date?: string;
  className?: string;
}

export function AlertCard({
  title,
  message,
  severity = "info",
  date,
  className,
}: AlertCardProps) {
  const Icon =
    severity === "critical"
      ? AlertCircle
      : severity === "warning"
        ? AlertTriangle
        : Info;
  return (
    <Card
      className={cn(
        "border-l-4",
        severity === "critical" && "border-l-destructive",
        severity === "warning" && "border-l-amber-500",
        severity === "info" && "border-l-primary",
        className
      )}
    >
      <CardHeader className="flex flex-row items-center gap-2 pb-2">
        <Icon
          className={cn(
            "h-4 w-4",
            severity === "critical" && "text-destructive",
            severity === "warning" && "text-amber-500",
            severity === "info" && "text-primary"
          )}
        />
        <span className="font-medium">{title}</span>
        {date && (
          <span className="ml-auto text-xs text-muted-foreground">{date}</span>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground">{message}</p>
      </CardContent>
    </Card>
  );
}
