"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "phosphor-react";
import { useEffect, useState } from "react";

export default function ThemeToggle({className}: {className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={` ${className}`}
    >
      {resolvedTheme === "dark" ? <Sun weight="fill"/> : <Moon weight="fill"/>}
    </button>
  );
}
