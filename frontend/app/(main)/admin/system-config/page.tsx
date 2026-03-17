import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminSystemConfigPage() {
  return (
    <div className="max-w-xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sensor thresholds</CardTitle>
          <p className="text-sm text-muted-foreground">Mock settings</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Soil moisture low (%)</Label>
            <Input type="number" defaultValue={20} className="mt-1" />
          </div>
          <div>
            <Label>Temperature high (°C)</Label>
            <Input type="number" defaultValue={38} className="mt-1" />
          </div>
          <Button>Save</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Notification settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Email alerts</Label>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <Label>Pest alerts</Label>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <Button>Save</Button>
        </CardContent>
      </Card>
    </div>
  );
}
