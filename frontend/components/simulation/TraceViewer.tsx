"use client";
import { useSimulationStore } from "../../store/simulationStore";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";

export function TraceViewer({ simulationId }: { simulationId: string }) {
  const traces = useSimulationStore((s) => s.traces);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Traces</CardTitle>
      </CardHeader>
      <CardContent className="max-h-80 overflow-auto">
        <Tabs defaultValue={traces[0]?.traceId}>
          <TabsList className="flex flex-wrap gap-1">
            {traces.slice(-5).map((trace) => (
              <TabsTrigger
                key={trace.traceId}
                value={trace.traceId}
                className="px-2 py-1 text-xs"
              >
                {trace.traceId.slice(0, 6)}
              </TabsTrigger>
            ))}
          </TabsList>
          {traces.slice(-5).map((trace) => (
            <TabsContent
              key={trace.traceId}
              value={trace.traceId}
              className="mt-2 space-y-1"
            >
              {trace.path.map((p, idx) => (
                <div key={idx} className="text-xs">
                  <span className="font-semibold">{p.service}</span> →{" "}
                  {p.action} ({new Date(p.timestamp).toLocaleTimeString()})
                  {p.error && (
                    <span className="text-red-500 ml-1">{p.error}</span>
                  )}
                </div>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
