"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { api } from "../../lib/api-client";
import { toast } from "../ui/toast";

export function FailureControls({ simulationId }: { simulationId: string }) {
  const [type, setType] = useState("crash");
  const [serviceId, setServiceId] = useState("");
  const [probability, setProbability] = useState(0.2);

  const inject = async () => {
    try {
      await api(`/simulations/${simulationId}/failure`, {
        method: "POST",
        body: JSON.stringify({
          failureConfig: { type, serviceId, probability },
        }),
      });
      toast.success("Failure injected");
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="space-y-2 border rounded-lg p-3">
      <div className="text-sm font-semibold">Failure Injection</div>
      <Select value={type} onValueChange={setType}>
        <SelectTrigger>
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="crash">Crash</SelectItem>
          <SelectItem value="network-delay">Network Delay</SelectItem>
          <SelectItem value="message-loss">Message Loss</SelectItem>
        </SelectContent>
      </Select>
      <Input
        placeholder="Service ID (optional)"
        value={serviceId}
        onChange={(e) => setServiceId(e.target.value)}
      />
      <Input
        type="number"
        step="0.1"
        min="0"
        max="1"
        value={probability}
        onChange={(e) => setProbability(Number(e.target.value))}
      />
      <Button onClick={inject} size="sm">
        Inject
      </Button>
    </div>
  );
}
