"use client";

import dynamic from "next/dynamic";
import { ServicePalette } from "../../components/canvas/ServicePalette";
import { PropertyPanel } from "../../components/canvas/PropertyPanel";
import { CanvasControls } from "../../components/canvas/CanvasControls";
import { Sidebar } from "../../components/layout/Sidebar";
import { Header } from "../../components/layout/Header";
import { useSimulationStore } from "../../store/simulationStore";

const ReactFlowCanvas = dynamic(
  () =>
    import("../../components/canvas/ServiceNode").then(
      (m) => m.ReactFlowCanvas,
    ),
  { ssr: false },
);

export default function DesignerPage() {
  const selected = useSimulationStore((s) => s.selectedServiceId);
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header title="Designer" subtitle="Build your topology" />
        <div className="flex flex-1 overflow-hidden">
          <div className="w-64 border-r">
            <ServicePalette />
          </div>
          <div className="flex-1 relative bg-muted/20">
            <CanvasControls />
            <ReactFlowCanvas />
          </div>
          <div className="w-80 border-l">
            <PropertyPanel serviceId={selected} />
          </div>
        </div>
      </div>
    </div>
  );
}
