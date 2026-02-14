"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "../ui/toast";
import { api } from "../../lib/api-client";

export function EventInjector({ simulationId }: { simulationId: string }) {
  const [type, setType] = useState("custom.event");
  const [payload, setPayload] = useState("{}");

  const send = async () => {
    try {
      await api(`/simulations/${simulationId}/inject`, {
        method: "POST",
        body: JSON.stringify({ event: { type, data: JSON.parse(payload) } }),
      });
      toast.success("Event injected");
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Input
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-40"
      />
      <Input
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
        className="w-56"
      />
      <Button size="sm" onClick={send}>
        Inject
      </Button>
    </div>
  );
}
