import { TemplateGallery } from "../../components/library/TemplateGallery";
import { Header } from "../../components/layout/Header";

export default function ExamplesPage() {
  return (
    <div className="flex h-screen">
      <div className="flex-1 flex flex-col">
        <Header title="Examples" subtitle="Templates by pattern" />
        <div className="p-4">
          <TemplateGallery showCategories />
        </div>
      </div>
    </div>
  );
}
