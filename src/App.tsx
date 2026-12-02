import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import resumePtUrl from "./imports/Igor Rodrigues.pdf?url";
import resumeEnUrl from "./imports/Igor Rodrigues - EN.pdf?url";
import ContactPanel from "./components/ContactPanel";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import LanguageToggle from "./components/LanguageToggle";
import { PAGES, delay, pad } from "./data";
import { dictionaries, type Language } from "./i18n";
import { I18nContext } from "./i18n-context";
import About from "./pages/About";
import Home from "./pages/Home";
import Journey from "./pages/Journey";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import useHashRoute, { href, navigate } from "./router";

const LANGUAGE_STORAGE_KEY = "portfolio-language";

const resumes: Record<Language, { url: string; fileName: string }> = {
  pt: { url: resumePtUrl, fileName: "Igor Rodrigues.pdf" },
  en: { url: resumeEnUrl, fileName: "Igor Rodrigues - EN.pdf" },
};

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    // localStorage can be unavailable (private mode, blocked storage)
  }
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

function isTypingTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const path = useHashRoute();
  const t = dictionaries[language];
  const resume = resumes[language];
  const lastPath = useRef(path);

  const segments = path.split("/").filter(Boolean);
  const pageIndex = Math.max(0, PAGES.findIndex((page) => page.path === `/${segments[0] ?? ""}`));
  // Old project detail links (#/projetos/<slug>) still land on the projects page
  const knownPage = PAGES.some((page) => page.path === `/${segments[0] ?? ""}`) && (segments.length <= 1 || (segments[0] === "projetos" && segments.length === 2));
  const pageLabel = knownPage ? t.nav[PAGES[pageIndex].key] : t.notFound.title;

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = pageIndex === 0 && knownPage ? t.documentTitle : `${pageLabel} · Igor Rodrigues`;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language, t, pageLabel, pageIndex, knownPage]);

  // Move focus to the new page title so keyboard and screen reader users land on the new content
  useEffect(() => {
    setMenuOpen(false);
    if (lastPath.current === path) return;
    lastPath.current = path;
    document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
  }, [path]);

  // Keys 1–5 jump between pages
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) return;
      const number = Number(event.key);
      if (Number.isInteger(number) && number >= 1 && number <= PAGES.length) navigate(PAGES[number - 1].path);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock page scroll behind the full-screen mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => event.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => {
      root.style.overflow = previous;
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const changeLanguage = (next: Language) => {
    if (next === language) return;
    const apply = () => flushSync(() => setLanguage(next));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof document.startViewTransition !== "function" || reduceMotion) {
      apply();
      return;
    }
    document.startViewTransition(apply);
  };

  let page;
  if (!knownPage) {
    page = (
      <div className="py-20">
        <p className="font-mono text-sm text-lime">404</p>
        <h1 tabIndex={-1} className="mt-4 text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-paper outline-none">
          {t.notFound.title}
        </h1>
        <a href={href("/")} className="btn-lime mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">
          {t.notFound.back} <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    );
  } else {
    const key = PAGES[pageIndex].key;
    page = {
      home: <Home resume={resume} />,
      about: <About />,
      journey: <Journey />,
      projects: <Projects />,
      skills: <Skills />,
    }[key];
  }

  const navItems = PAGES.map((item, index) => ({ ...item, number: pad(index + 1), label: t.nav[item.key], active: knownPage && index === pageIndex }));

  return (
    <I18nContext.Provider value={{ t, language }}>
      <a href="#conteudo" onClick={(event) => { event.preventDefault(); document.querySelector<HTMLElement>("main h1")?.focus(); }} className="sr-only z-60 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t.nav.skipToContent}
      </a>

      {/* ---------- Desktop sidebar ---------- */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col overflow-y-auto border-r border-paper/10 bg-ground px-7 py-8 lg:flex">
        <a href={href("/")} className="group flex items-center gap-3" aria-label={t.nav.home}>
          <span className="monogram grid h-11 w-11 place-items-center rounded-2xl bg-lime text-sm font-extrabold tracking-tight text-ground transition-transform duration-300 group-hover:-rotate-6">IR</span>
          <span>
            <span className="block font-bold tracking-tight text-paper">Igor Rodrigues</span>
            <span className="block text-xs text-paper/45">Cloud Solutions Architect</span>
          </span>
        </a>

        <nav className="mt-14" aria-label={t.nav.mainLabel}>
          <ol className="space-y-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={href(item.path)}
                  aria-current={item.active ? "page" : undefined}
                  className={`nav-link group flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors ${item.active ? "bg-paper/6 text-paper" : "text-paper/55 hover:text-paper"}`}
                >
                  <span className={`font-mono text-xs transition-colors ${item.active ? "text-lime" : "text-paper/30 group-hover:text-paper/60"}`}>{item.number}</span>
                  <span className="text-[15px] font-medium">{item.label}</span>
                  {item.active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 hidden px-3 text-xs leading-relaxed text-paper/30 xl:block">{t.nav.keyboardHint}</p>
        </nav>

        <div className="mt-auto space-y-6 pt-10">
          <ContactPanel resume={resume} />
          <div className="flex items-center justify-between border-t border-paper/10 pt-5">
            <LanguageToggle language={language} onChange={changeLanguage} label={t.languageToggle} />
            <span className="font-mono text-[11px] text-paper/30">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </aside>

      {/* ---------- Mobile top bar ---------- */}
      <header className="sticky top-0 z-40 border-b border-paper/10 bg-ground/85 backdrop-blur-lg lg:hidden">
        <div className="flex h-16 items-center justify-between gap-3 px-5">
          <a href={href("/")} className="flex min-w-0 items-center gap-3" aria-label={t.nav.home}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime text-xs font-extrabold text-ground">IR</span>
            {knownPage && (
              <span className="truncate font-mono text-xs text-paper/55">
                <span className="text-lime">{pad(pageIndex + 1)}</span>/{pad(PAGES.length)} · {t.nav[PAGES[pageIndex].key]}
              </span>
            )}
          </a>
          <div className="flex items-center gap-2">
            <LanguageToggle language={language} onChange={changeLanguage} label={t.languageToggle} />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full border border-paper/15 text-paper"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Icon name={menuOpen ? "x" : "menu"} className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-menu" className="menu-sheet fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-ground px-5 pb-8 pt-6 lg:hidden">
          <nav aria-label={t.nav.mainLabel}>
            <ol>
              {navItems.map((item, index) => (
                <li key={item.key} className="rise" style={delay(index * 40)}>
                  <a href={href(item.path)} onClick={() => setMenuOpen(false)} aria-current={item.active ? "page" : undefined} className="flex items-baseline gap-4 border-b border-paper/10 py-4">
                    <span className={`font-mono text-xs ${item.active ? "text-lime" : "text-paper/35"}`}>{item.number}</span>
                    <span className={`text-4xl font-bold tracking-[-0.04em] ${item.active ? "text-lime" : "text-paper"}`}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-auto pt-10">
            <ContactPanel resume={resume} />
          </div>
        </div>
      )}

      <main id="conteudo" className="relative lg:pl-72">
        <div key={path} className="mx-auto min-h-[calc(100dvh-4rem)] max-w-5xl px-5 py-12 sm:px-8 md:py-16 lg:min-h-dvh lg:px-12 lg:py-20">
          {page}
        </div>
        <Footer />
      </main>
    </I18nContext.Provider>
  );
}

export default App;
