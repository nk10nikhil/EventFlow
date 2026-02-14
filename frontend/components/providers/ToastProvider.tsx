import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

export const ToastProvider = ({ children }: { children: ReactNode }) => (
  <>
    <Toaster position="top-right" />
    {children}
  </>
);
