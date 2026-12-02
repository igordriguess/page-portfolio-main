import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

// Old one-page anchors keep working by sending visitors to the page that now holds that content
const LEGACY_ANCHORS: Record<string, string> = {
  inicio: "/",
  sobre: "/sobre",
  experiencia: "/trajetoria",
  projetos: "/projetos",
  competencias: "/habilidades",
  formacao: "/habilidades",
  contato: "/",
};

// Hash routing (#/sobre) works on any static host without server rewrites
export function readPath() {
  const raw = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  if (!raw) return "/";
  if (!raw.startsWith("/")) return LEGACY_ANCHORS[raw] ?? "/";
  return raw.replace(/\/+$/, "") || "/";
}

export function href(path: string) {
  return `#${path}`;
}

export function navigate(path: string) {
  window.location.hash = path;
}

export default function useHashRoute() {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onChange = () => {
      const next = readPath();
      const apply = () => {
        flushSync(() => setPath(next));
        window.scrollTo({ top: 0, behavior: "instant" });
      };
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (typeof document.startViewTransition === "function" && !reduceMotion) {
        document.startViewTransition(apply);
      } else {
        apply();
      }
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return path;
}
