"use client";
import { Button } from "../ui/button";
import { api } from "../../lib/api-client";
import { toast } from "../ui/toast";

export function SimulationControls({ simulationId }: { simulationId: string }) {
  const call = async (action: "start" | "pause" | "stop") => {
    try {
      await api(`/simulations/${simulationId}/${action}`, { method: "POST" });
      toast.success(`Simulation ${action}`);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="flex gap-2">
      <Button size="sm" onClick={() => call("start")}>
        Start
      </Button>
      <Button size="sm" variant="secondary" onClick={() => call("pause")}>
        Pause
      </Button>
      <Button size="sm" variant="outline" onClick={() => call("stop")}>
        Stop
      </Button>
    </div>
  );
}
