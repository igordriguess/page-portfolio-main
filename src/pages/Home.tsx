import portrait448 from "../assets/portrait-448.webp";
import portrait672 from "../assets/portrait-672.webp";
import portrait896 from "../assets/portrait-896.webp";
import portraitFallback from "../assets/portrait-672.jpg";
import Icon from "../components/Icon";
import OrbitBadge from "../components/OrbitBadge";
import { CLOUD_COUNT, PAGES, certifications, delay, pad, yearsOfExperience } from "../data";
import { useI18n } from "../i18n-context";
import { href } from "../router";

export default function Home({ resume }: { resume: { url: string; fileName: string } }) {
  const { t } = useI18n();
  const home = t.home;

  const stats = [
    { value: `${yearsOfExperience()}+`, label: home.stats.years },
    { value: String(CLOUD_COUNT), label: home.stats.clouds },
    { value: String(certifications.length), label: home.stats.certs },
    { value: pad(t.projects.items.length), label: home.stats.projects },
  ];

  const explore = PAGES.slice(1).map((page, index) => ({
    ...page,
    number: index + 2,
    label: t.nav[page.key],
    teaser: home.explore[page.key as keyof typeof home.explore],
  }));

  return (
    <>
      <section className="grid items-center gap-14 xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-14">
        <figure className="rise relative mx-auto w-full max-w-64 sm:max-w-76 xl:mx-0 xl:w-76" style={delay(20)}>
          <div className="relative">
            <div className="portrait-frame overflow-hidden rounded-4xl">
              <picture>
                <source type="image/webp" srcSet={`${portrait448} 448w, ${portrait672} 672w, ${portrait896} 896w`} sizes="304px" />
                <img src={portraitFallback} alt={home.photoAlt} width={448} height={448} fetchPriority="high" className="portrait aspect-4/5 w-full object-cover" />
              </picture>
            </div>
            <OrbitBadge text={home.badge} className="absolute -bottom-5 -left-5 sm:-bottom-8 sm:-left-8" />
          </div>
        </figure>

        <div className="@container min-w-0">
          <p className="rise font-mono text-xs uppercase tracking-[0.2em] text-lime">{t.journey.jobs[0].role}</p>

          <p className="rise mt-10 font-mono text-sm text-paper/50" style={delay(40)}>
            {home.greeting}
          </p>
          <h1 tabIndex={-1} className="rise mt-2 text-[clamp(3rem,18cqw,8rem)] font-extrabold leading-[0.85] tracking-[-0.055em] text-paper outline-none" style={delay(80)}>
            Igor
            <br />
            <span className="outline-text">Rodrigues</span>
          </h1>

          <p className="rise mt-10 max-w-2xl text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-paper" style={delay(140)}>
            {home.headlineStart} <span className="accent-serif">{home.headlineAccent}</span>
          </p>
          <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-paper/60" style={delay(180)}>
            {home.description}
          </p>

          <div className="rise mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(220)}>
            <a href={href("/projetos")} className="btn-lime group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold whitespace-nowrap">
              {home.cta}
              <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={resume.url} download={resume.fileName} className="btn-line inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium whitespace-nowrap">
              <Icon name="download" className="h-4 w-4" /> {t.downloadCv}
            </a>
          </div>
        </div>
      </section>

      <dl className="rise mt-20 grid grid-cols-2 border-y border-paper/10 md:grid-cols-4" style={delay(260)}>
        {stats.map((stat, index) => (
          <div key={stat.label} className={`border-paper/10 px-1 py-6 sm:px-5 ${index % 2 === 1 ? "border-l pl-5" : ""} ${index >= 2 ? "border-t md:border-t-0" : ""} ${index === 2 ? "md:border-l md:pl-5" : ""}`}>
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-4xl font-bold tracking-[-0.04em] text-paper sm:text-5xl">{stat.value}</span>
              <span className="mt-2 block text-sm leading-snug text-paper/50">{stat.label}</span>
            </dd>
          </div>
        ))}
      </dl>

      <section className="mt-20" aria-labelledby="explore-title">
        <h2 id="explore-title" className="rise font-mono text-xs uppercase tracking-[0.2em] text-paper/50" style={delay(300)}>
          {home.exploreTitle}
        </h2>
        <ol className="mt-4 border-t border-paper/10">
          {explore.map((page, index) => (
            <li key={page.key} className="rise" style={delay(320 + index * 50)}>
              <a href={href(page.path)} className="index-row group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-paper/10 py-6 sm:grid-cols-[3.5rem_14rem_1fr_auto] sm:gap-6">
                <span className="col-start-1 row-start-1 font-mono text-sm text-paper/35 transition-colors group-hover:text-lime">{pad(page.number)}</span>
                <span className="col-start-2 row-start-1 text-2xl font-bold tracking-[-0.03em] text-paper transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">{page.label}</span>
                <span className="col-span-2 col-start-2 row-start-2 text-paper/55 sm:col-span-1 sm:col-start-3 sm:row-start-1">{page.teaser}</span>
                <Icon name="arrow" className="col-start-3 row-start-1 h-5 w-5 justify-self-end text-paper/40 transition duration-300 group-hover:-rotate-45 group-hover:text-lime sm:col-start-4" />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
