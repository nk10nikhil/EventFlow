"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { api } from "../../lib/api-client";
import { toast } from "../ui/toast";
import Link from "next/link";

interface Simulation {
  id: string;
  name: string;
  description?: string;
}

export function SimulationCard() {
  const [items, setItems] = useState<Simulation[]>([]);
  useEffect(() => {
    api("/simulations/public")
      .then(setItems)
      .catch((e) => toast.error(e.message));
  }, []);

  return (
    <>
      {items.map((sim) => (
        <Card key={sim.id}>
          <CardHeader>
            <CardTitle>{sim.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-sm text-muted-foreground">
              {sim.description}
            </div>
            <div className="flex gap-2">
              <Link href={`/simulate/${sim.id}`}>
                <Button size="sm">Simulate</Button>
              </Link>
              <Link href={`/designer?load=${sim.id}`}>
                <Button size="sm" variant="secondary">
                  Load
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
