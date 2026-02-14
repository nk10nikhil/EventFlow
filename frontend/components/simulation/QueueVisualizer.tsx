"use client";
import { useSimulationStore } from "../../store/simulationStore";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function QueueVisualizer({ simulationId }: { simulationId: string }) {
  const queueDepths = useSimulationStore((s) => s.queueDepths);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Queues</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(queueDepths).map(([id, depth]) => (
          <div key={id} className="text-xs flex items-center gap-2">
            <span className="w-24 truncate">{id}</span>
            <div className="flex-1 h-2 bg-muted rounded">
              <div
                className="h-2 bg-primary rounded"
                style={{ width: `${Math.min(depth, 20) * 5}%` }}
              />
            </div>
            <span>{depth}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
