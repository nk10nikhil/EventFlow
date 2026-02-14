import { Header } from "../../../components/layout/Header";
import { PerformanceChart } from "../../../components/analytics/PerformanceChart";
import { Heatmap } from "../../../components/analytics/Heatmap";
import { ExportButton } from "../../../components/analytics/ExportButton";

export default function AnalyticsPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col">
        <Header
          title="Analytics"
          subtitle={`Simulation ${params.id}`}
          actions={<ExportButton simulationId={params.id} />}
        />
        <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-auto">
          <PerformanceChart simulationId={params.id} />
          <Heatmap simulationId={params.id} />
        </div>
      </div>
    </div>
  );
}
