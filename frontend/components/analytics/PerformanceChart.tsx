"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useSimulationStore } from "../../store/simulationStore";

export function PerformanceChart({ simulationId }: { simulationId: string }) {
  const stats = useSimulationStore((s) => s.stats);
  const data = stats
    ? [{ name: "now", latency: stats.avgLatency, eps: stats.eventsPerSecond }]
    : [];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Performance</CardTitle>
      </CardHeader>
      <CardContent className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="latency" stroke="#8884d8" />
            <Line type="monotone" dataKey="eps" stroke="#82ca9d" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
