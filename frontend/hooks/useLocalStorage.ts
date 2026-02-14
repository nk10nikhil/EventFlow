import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const stored =
      typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
    if (stored) setValue(JSON.parse(stored));
  }, [key]);

  useEffect(() => {
    if (typeof window !== "undefined")
      window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
