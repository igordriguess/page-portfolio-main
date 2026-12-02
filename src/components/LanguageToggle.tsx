import type { Language } from "../i18n";

export default function LanguageToggle({ language, onChange, label }: { language: Language; onChange: (language: Language) => void; label: string }) {
  const options: Language[] = ["pt", "en"];
  return (
    <div role="group" aria-label={label} className="relative grid grid-cols-2 rounded-full border border-paper/15 p-0.5 font-mono text-[11px] font-medium uppercase">
      <span
        aria-hidden="true"
        className={`language-thumb absolute inset-y-0.5 left-0.5 w-9 rounded-full bg-lime transition-transform duration-200 ease-out ${language === "en" ? "translate-x-full" : "translate-x-0"}`}
      />
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={language === option}
          title={language === option ? undefined : label}
          className={`relative z-10 h-7 w-9 rounded-full tracking-wider transition-colors duration-200 ${language === option ? "text-ground" : "text-paper/50 hover:text-paper"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
