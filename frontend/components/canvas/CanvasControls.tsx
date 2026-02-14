"use client";
import { Button } from "../ui/button";
import { useSimulationStore } from "../../store/simulationStore";
import { toast } from "../ui/toast";

export function CanvasControls() {
  const config = useSimulationStore((s) => s.config);
  const setConfig = useSimulationStore((s) => s.setConfig);

  const save = () => {
    if (typeof window !== "undefined" && config) {
      window.localStorage.setItem("eventflow-draft", JSON.stringify(config));
      toast.success("Draft saved");
    }
  };

  const load = () => {
    if (typeof window !== "undefined") {
      const raw = window.localStorage.getItem("eventflow-draft");
      if (raw) setConfig(JSON.parse(raw));
    }
  };

  return (
    <div className="absolute right-4 top-4 flex gap-2 z-10">
      <Button size="sm" onClick={save}>
        Save
      </Button>
      <Button size="sm" variant="secondary" onClick={load}>
        Load
      </Button>
      <Button size="sm" variant="outline" onClick={() => setConfig(config!)}>
        Validate
      </Button>
    </div>
  );
}
