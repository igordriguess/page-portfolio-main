import Icon, { type IconName } from "../components/Icon";
import NextLink from "../components/NextLink";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { delay, pad } from "../data";
import { useI18n } from "../i18n-context";

// Order matches t.about.steps
const stepIcons: IconName[] = ["target", "search", "layers", "branch"];

export default function About() {
  const { t } = useI18n();
  const about = t.about;

  return (
    <>
      <PageHeader number={2} label={t.nav.about} titleStart={about.titleStart} titleAccent={about.titleAccent} />

      <p className="rise mt-12 max-w-3xl font-serif text-[clamp(1.75rem,3.6vw,2.6rem)] italic leading-[1.15] text-paper/90" style={delay(140)}>
        {about.lead}
      </p>

      <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-6 text-[17px] leading-relaxed text-paper/65">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="rise" style={delay(180 + index * 60)}>
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="rise card h-fit rounded-3xl p-6 sm:p-7" style={delay(240)}>
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">{about.factsTitle}</h2>
          <dl className="mt-5">
            {about.facts.map((fact) => (
              <div key={fact.label} className="border-b border-paper/10 py-3.5 last:border-b-0 last:pb-0">
                <dt className="text-xs text-paper/40">{fact.label}</dt>
                <dd className="mt-1 text-paper/90">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <blockquote className="rise relative mt-24 border-l-2 border-lime pl-6 sm:pl-10">
        <p className="max-w-3xl text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-paper">
          “{about.quote}”
        </p>
        <footer className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-paper/45">— Igor Rodrigues</footer>
      </blockquote>

      <section className="mt-24">
        <SectionTitle>{about.processTitle}</SectionTitle>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.steps.map((step, index) => (
            <li key={step.title} className="rise card card-hover relative rounded-3xl p-6" style={delay(index * 70)}>
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-lime/10 text-lime">
                  <Icon name={stepIcons[index]} className="h-5 w-5" />
                </span>
                <span className="font-mono text-sm text-paper/30">{pad(index + 1)}</span>
              </div>
              <p className="mt-8 text-xl font-bold tracking-[-0.02em] text-paper">{step.title}</p>
              <p className="mt-2 leading-relaxed text-paper/55">{step.caption}</p>
            </li>
          ))}
        </ol>
      </section>

      <NextLink eyebrow={t.nav.next} title={t.nav.journey} path="/trajetoria" />
    </>
  );
}
