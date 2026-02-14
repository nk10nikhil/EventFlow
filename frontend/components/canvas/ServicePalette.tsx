"use client";
import { Button } from "../ui/button";
import { useSimulationStore } from "../../store/simulationStore";
import { v4 as uuid } from "uuid";

const presets = [
  { name: "API", publishes: ["request.received"], subscribes: [] },
  {
    name: "Worker",
    publishes: ["work.done"],
    subscribes: ["request.received"],
  },
  {
    name: "Notifier",
    publishes: ["notification.sent"],
    subscribes: ["work.done"],
  },
];

export function ServicePalette() {
  const config = useSimulationStore((s) => s.config);
  const setConfig = useSimulationStore((s) => s.setConfig);

  const addService = (preset: (typeof presets)[number]) => {
    if (!config) return;
    const service = {
      id: uuid(),
      name: preset.name,
      processingTime: config.defaultProcessingTime,
      errorRate: config.defaultErrorRate,
      eventsPublished: preset.publishes,
      eventsSubscribed: preset.subscribes,
      position: { x: 100 + Math.random() * 300, y: 100 + Math.random() * 300 },
    };
    setConfig({ ...config, services: [...config.services, service] });
  };

  return (
    <div className="p-3 space-y-2">
      <div className="text-sm font-semibold">Palette</div>
      {presets.map((p) => (
        <Button
          key={p.name}
          variant="secondary"
          className="w-full"
          onClick={() => addService(p)}
        >
          {p.name}
        </Button>
      ))}
    </div>
  );
}
