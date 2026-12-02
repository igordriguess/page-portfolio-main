import { useState } from "react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, whatsappUrl } from "../data";
import { useI18n } from "../i18n-context";
import Icon, { type IconName } from "./Icon";

// Always-available contact block (sidebar and mobile menu) — replaces the old "Contact" page section
export default function ContactPanel({ resume }: { resume: { url: string; fileName: string } }) {
  const { t } = useI18n();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const links: { href: string; icon: IconName; label: string; external?: boolean }[] = [
    { href: LINKEDIN_URL, icon: "linkedin", label: "LinkedIn", external: true },
    { href: GITHUB_URL, icon: "github", label: "GitHub", external: true },
    { href: whatsappUrl(t), icon: "whatsapp", label: t.contact.whatsapp, external: true },
    { href: `mailto:${EMAIL}`, icon: "mail", label: t.contact.email },
  ];

  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/45">
        <span className="status-dot" aria-hidden="true" />
        {t.contact.label}
      </p>
      <button
        type="button"
        onClick={copyEmail}
        aria-live="polite"
        title={t.contact.copy}
        className="group mt-3 flex w-full items-center justify-between gap-2 text-left text-sm text-paper/80 transition-colors hover:text-lime"
      >
        <span className="truncate">{copyState === "copied" ? t.contact.copied : copyState === "failed" ? t.contact.copyFailed : EMAIL}</span>
        <Icon name={copyState === "copied" ? "check" : "copy"} className="h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100" />
      </button>
      <ul className="mt-4 flex items-center gap-1.5">
        {links.map((link) => (
          <li key={link.icon}>
            <a
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              aria-label={link.label}
              title={link.label}
              className="grid h-9 w-9 place-items-center rounded-full border border-paper/12 text-paper/65 transition-colors hover:border-lime hover:text-lime"
            >
              <Icon name={link.icon} className="h-4 w-4" />
            </a>
          </li>
        ))}
      </ul>
      <a href={resume.url} download={resume.fileName} className="btn-line mt-5 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium">
        <Icon name="download" className="h-4 w-4" /> {t.downloadCv}
      </a>
    </div>
  );
}
