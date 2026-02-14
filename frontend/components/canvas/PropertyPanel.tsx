"use client";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useSimulationStore } from "../../store/simulationStore";

export function PropertyPanel({ serviceId }: { serviceId?: string }) {
  const config = useSimulationStore((s) => s.config);
  const setConfig = useSimulationStore((s) => s.setConfig);
  if (!config)
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Load or create a simulation.
      </div>
    );
  const service = config.services.find((s) => s.id === serviceId);
  if (!service)
    return (
      <div className="p-4 text-sm text-muted-foreground">
        Select a service to edit.
      </div>
    );

  const update = (field: string, value: any) => {
    const updatedServices = config.services.map((s) =>
      s.id === service.id ? { ...s, [field]: value } : s,
    );
    setConfig({ ...config, services: updatedServices });
  };

  return (
    <div className="p-4 space-y-3">
      <div className="text-sm font-semibold">Properties</div>
      <div className="space-y-1">
        <Label>Name</Label>
        <Input
          value={service.name}
          onChange={(e) => update("name", e.target.value)}
        />
      </div>
      <div className="space-y-1">
        <Label>Processing Time (ms)</Label>
        <input
          type="range"
          min={0}
          max={1000}
          value={service.processingTime}
          onChange={(e) => update("processingTime", Number(e.target.value))}
        />
        <div className="text-xs text-muted-foreground">
          {service.processingTime} ms
        </div>
      </div>
      <div className="space-y-1">
        <Label>Error Rate</Label>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={service.errorRate}
          onChange={(e) => update("errorRate", Number(e.target.value))}
        />
        <div className="text-xs text-muted-foreground">
          {Math.round(service.errorRate * 100)}%
        </div>
      </div>
      <div className="space-y-1">
        <Label>Publishes</Label>
        <Input
          value={service.eventsPublished.join(",")}
          onChange={(e) =>
            update(
              "eventsPublished",
              e.target.value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean),
            )
          }
        />
      </div>
      <div className="space-y-1">
        <Label>Subscribes</Label>
        <Input
          value={service.eventsSubscribed.join(",")}
          onChange={(e) =>
            update(
              "eventsSubscribed",
              e.target.value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean),
            )
          }
        />
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={() =>
            update("position", {
              x: service.position.x + 10,
              y: service.position.y + 10,
            })
          }
        >
          Nudge
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            setConfig({
              ...config,
              services: config.services.filter((s) => s.id !== service.id),
            })
          }
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
