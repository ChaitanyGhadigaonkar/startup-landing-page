"use client";

import * as React from "react";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "System", icon: Laptop },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div className="border-border bg-muted inline-flex h-9 w-24 items-center rounded-lg border p-1 opacity-50" />
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Theme selector"
      className="border-border bg-muted inline-flex h-9 items-center gap-0.5 rounded-lg border p-1"
    >
      {options.map(({ value, label, icon: Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${label} theme`}
            onClick={() => setTheme(value)}
            className={`relative flex h-7 w-7 items-center justify-center rounded-md text-xs font-medium transition-colors ${
              isActive
                ? "bg-background text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}

export default ThemeToggle;
