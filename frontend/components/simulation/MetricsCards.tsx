"use client";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useSimulation } from "../../hooks/useSimulation";
import { useSimulationStore } from "../../store/simulationStore";

export function MetricsCards({ simulationId }: { simulationId: string }) {
  useSimulation(simulationId);
  const stats = useSimulationStore((s) => s.stats);

  useEffect(() => {
    // subscribe handled in hook
  }, [simulationId]);

  const items = [
    { label: "Events/s", value: stats?.eventsPerSecond?.toFixed(1) || "0" },
    {
      label: "Avg latency",
      value: stats ? `${Math.round(stats.avgLatency)} ms` : "0 ms",
    },
    {
      label: "Queue depth",
      value: stats
        ? Object.values(stats.queueDepths || {}).reduce((a, b) => a + b, 0)
        : 0,
    },
    {
      label: "Error rate",
      value: stats ? `${Math.round(stats.errorRate * 100)}%` : "0%",
    },
  ];

  return (
    <>
      {items.map((item) => (
        <Card key={item.label}>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              {item.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {item.value}
          </CardContent>
        </Card>
      ))}
    </>
  );
}
