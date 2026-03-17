"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

export default function PestDetectionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<{ disease: string; confidence: number } | null>(null);

  const handleUpload = () => {
    if (!file) return;
    setResult({ disease: "Leaf Spot (Cercospora)", confidence: 85 });
  };

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Upload plant image</CardTitle>
        <p className="text-sm text-muted-foreground">Disease classification (mock)</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 rounded-lg border border-dashed p-6">
          <input
            type="file"
            accept="image/*"
            className="text-sm"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </div>
        <Button onClick={handleUpload} disabled={!file}>
          <Upload className="mr-2 h-4 w-4" />
          Classify
        </Button>
        {result && (
          <div className="rounded-lg bg-muted p-4">
            <p className="font-medium">Result: {result.disease}</p>
            <p className="text-sm text-muted-foreground">Confidence: {result.confidence}%</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
