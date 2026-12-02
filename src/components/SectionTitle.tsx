import type { ReactNode } from "react";

export default function SectionTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-paper/10 pb-4">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">{children}</h2>
      {aside && <p className="font-mono text-xs text-lime">{aside}</p>}
    </div>
  );
}
