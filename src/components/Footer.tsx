import { useI18n } from "../i18n-context";
import Icon from "./Icon";

export default function Footer() {
  const { t } = useI18n();

  const backToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  };

  return (
    <footer className="border-t border-paper/10">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-paper/40 sm:px-8 lg:px-12">
        <p>
          © {new Date().getFullYear()} Igor Rodrigues — {t.footer.rights}
        </p>
        <button type="button" onClick={backToTop} aria-label={t.footer.backToTop} title={t.footer.backToTop} className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-lime hover:text-lime">
          <Icon name="arrowUp" className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
