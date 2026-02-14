"use client";
import { Button } from "../ui/button";

export function ExportButton({ simulationId }: { simulationId: string }) {
  const exportReport = () => {
    window.print();
  };
  return (
    <Button size="sm" onClick={exportReport}>
      Export
    </Button>
  );
}
