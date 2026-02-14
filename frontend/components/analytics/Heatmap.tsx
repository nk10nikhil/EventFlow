"use client";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function Heatmap({ simulationId }: { simulationId: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Heatmap</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Heatmap rendering placeholder.
      </CardContent>
    </Card>
  );
}
