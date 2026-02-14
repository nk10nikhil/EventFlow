"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export function ShareDialog({ link }: { link: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="secondary">
          Share
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share simulation</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Input value={link} readOnly />
          <Button onClick={() => navigator.clipboard.writeText(link)}>
            Copy link
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
