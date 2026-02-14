import { SimulationCard } from "../../components/library/SimulationCard";
import { TemplateGallery } from "../../components/library/TemplateGallery";
import { Header } from "../../components/layout/Header";

export default function LibraryPage() {
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col">
        <Header title="Library" subtitle="Saved simulations" />
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 overflow-auto">
          <SimulationCard />
          <TemplateGallery />
        </div>
      </div>
    </div>
  );
}
