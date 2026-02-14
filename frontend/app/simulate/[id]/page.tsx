import { Suspense } from "react";
import { MetricsCards } from "../../../components/simulation/MetricsCards";
import { TraceViewer } from "../../../components/simulation/TraceViewer";
import { EventInjector } from "../../../components/simulation/EventInjector";
import { FailureControls } from "../../../components/simulation/FailureControls";
import { QueueVisualizer } from "../../../components/simulation/QueueVisualizer";
import { LiveFlowAnimation } from "../../../components/simulation/LiveFlowAnimation";
import { Header } from "../../../components/layout/Header";
import { SimulationControls } from "../../../components/simulation/SimulationControls";

export default function SimulatePage({ params }: { params: { id: string } }) {
  const { id } = params;
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col">
        <Header
          title="Simulation"
          subtitle={`ID: ${id}`}
          actions={
            <div className="flex items-center gap-2">
              <SimulationControls simulationId={id} />
              <EventInjector simulationId={id} />
            </div>
          }
        />
        <div className="p-4 grid grid-cols-1 lg:grid-cols-4 gap-4">
          <MetricsCards simulationId={id} />
        </div>
        <div className="flex flex-1 overflow-hidden p-4 gap-4">
          <div className="flex-1 bg-muted/20 rounded-lg p-2">
            <LiveFlowAnimation simulationId={id} />
          </div>
          <div className="w-96 space-y-4 overflow-y-auto">
            <QueueVisualizer simulationId={id} />
            <FailureControls simulationId={id} />
            <Suspense fallback={<div>Loading traces...</div>}>
              <TraceViewer simulationId={id} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
