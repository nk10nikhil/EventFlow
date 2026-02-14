import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../../lib/utils";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;

export const SheetContent = ({
  className,
  side = "right",
  ...props
}: DialogPrimitive.DialogContentProps & { side?: "left" | "right" }) => (
  <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="fixed inset-0 bg-black/50" />
    <DialogPrimitive.Content
      className={cn(
        "fixed top-0 h-full w-96 bg-card shadow-lg",
        side === "right" ? "right-0" : "left-0",
        className,
      )}
      {...props}
    />
  </DialogPrimitive.Portal>
);
