import { href } from "../router";
import Icon from "./Icon";

// Big "continue reading" link at the end of each page, so the site reads like chapters
export default function NextLink({ eyebrow, title, path, compact = false }: { eyebrow: string; title: string; path: string; compact?: boolean }) {
  const size = compact ? "text-[clamp(1.5rem,3.5vw,2.5rem)] leading-[1.05]" : "text-[clamp(2rem,6vw,4rem)] leading-none";
  return (
    <a href={href(path)} className="group mt-24 flex items-end justify-between gap-6 border-t border-paper/10 pt-8">
      <span className="min-w-0">
        <span className="block font-mono text-xs uppercase tracking-[0.2em] text-paper/45">{eyebrow}</span>
        <span className={`mt-3 block font-bold tracking-[-0.04em] text-paper transition-colors group-hover:text-lime ${size}`}>{title}</span>
      </span>
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-paper/15 text-paper transition duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ground sm:h-16 sm:w-16">
        <Icon name="arrow" className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-45" />
      </span>
    </a>
  );
}
