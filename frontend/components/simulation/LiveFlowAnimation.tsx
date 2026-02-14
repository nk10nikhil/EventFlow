"use client";
import dynamic from "next/dynamic";
import { useSimulationStore } from "../../store/simulationStore";
import { useEffect } from "react";
import { useSimulation } from "../../hooks/useSimulation";

const ReactFlowCanvas = dynamic(
  () => import("../canvas/ServiceNode").then((m) => m.ReactFlowCanvas),
  { ssr: false },
);

export function LiveFlowAnimation({ simulationId }: { simulationId: string }) {
  useSimulation(simulationId);
  const config = useSimulationStore((s) => s.config);
  useEffect(() => {
    // Additional animation hooks could go here
  }, [config]);
  return <ReactFlowCanvas />;
}
