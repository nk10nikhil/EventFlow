"use client";

import { ReactNode, useEffect } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import { ToastProvider } from "../providers/ToastProvider";
import { SocketProvider } from "../providers/SocketProvider";
import { ThemeProvider } from "../providers/ThemeProvider";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Placeholder for keyboard shortcuts
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
    >
      <ThemeProvider>
        <ToastProvider>
          <SocketProvider>{children}</SocketProvider>
        </ToastProvider>
      </ThemeProvider>
    </NextThemeProvider>
  );
}
