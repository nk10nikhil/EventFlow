"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { api } from "../../lib/api-client";
import { toast } from "../ui/toast";
import Link from "next/link";

interface Template {
  id: string;
  name: string;
  description?: string;
  category: string;
}

export function TemplateGallery({
  showCategories,
}: {
  showCategories?: boolean;
}) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [category, setCategory] = useState<string>("all");

  useEffect(() => {
    api("/templates")
      .then(setTemplates)
      .catch((e) => toast.error(e.message));
  }, []);

  const categories = ["all", ...new Set(templates.map((t) => t.category))];
  const filtered =
    category === "all"
      ? templates
      : templates.filter((t) => t.category === category);

  return (
    <div className="space-y-3">
      {showCategories && (
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList>
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((tpl) => (
          <Card key={tpl.id}>
            <CardHeader>
              <CardTitle>{tpl.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm text-muted-foreground">
                {tpl.description}
              </div>
              <div className="flex gap-2">
                <Link href={`/designer?template=${tpl.id}`}>
                  <Button size="sm">Load</Button>
                </Link>
                <Link href={`/simulate/${tpl.id}`}>
                  <Button size="sm" variant="secondary">
                    Try
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
