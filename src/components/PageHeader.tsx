import { delay, pad } from "../data";

type Props = {
  number: number;
  label: string;
  titleStart: string;
  titleAccent: string;
  description?: string;
};

export default function PageHeader({ number, label, titleStart, titleAccent, description }: Props) {
  return (
    <header>
      <p className="rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
        <span className="text-lime">{pad(number)}</span>
        <span className="h-px w-10 bg-paper/20" />
        {label}
      </p>
      <h1 tabIndex={-1} className="rise mt-6 max-w-4xl text-[clamp(2.6rem,7vw,5.25rem)] font-bold leading-[0.95] tracking-[-0.045em] text-paper outline-none" style={delay(60)}>
        {titleStart} <span className="accent-serif">{titleAccent}</span>
      </h1>
      {description && (
        <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-paper/60" style={delay(120)}>
          {description}
        </p>
      )}
    </header>
  );
}
