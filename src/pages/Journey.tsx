import Icon from "../components/Icon";
import NextLink from "../components/NextLink";
import PageHeader from "../components/PageHeader";
import { LINKEDIN_URL, degree, delay, jobs, monthIndex, nowMonth, pad } from "../data";
import { useI18n } from "../i18n-context";

export default function Journey() {
  const { t } = useI18n();
  const journey = t.journey;

  // Staircase chart on a shared year axis: from January of the first year to January of next year
  const firstYear = jobs[jobs.length - 1].start[0];
  const lastYear = nowMonth()[0] + 1;
  const origin = monthIndex([firstYear, 1]);
  const today = monthIndex(nowMonth());
  const span = monthIndex([lastYear, 1]) - origin;
  const percent = (value: number) => ((value - origin) / span) * 100;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);
  const formatDuration = (months: number) => journey.duration(Math.floor(months / 12), months % 12);

  // Oldest role first, so the bars climb like steps toward today
  const steps = jobs
    .map((job, index) => {
      const start = monthIndex(job.start);
      const end = job.end ? monthIndex(job.end) : today;
      return { ...job, role: journey.jobs[index].role, date: journey.jobs[index].date, start, end, current: index === 0 };
    })
    .reverse();
  const totalMonths = today - steps[0].start;

  const gridLines = (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {years.map((year) => (
        <span key={year} className="absolute inset-y-0 w-px bg-paper/7" style={{ left: `${percent(monthIndex([year, 1]))}%` }} />
      ))}
    </div>
  );

  return (
    <>
      <PageHeader number={3} label={t.nav.journey} titleStart={journey.titleStart} titleAccent={journey.titleAccent} description={journey.description} />

      <figure className="rise card mt-16 rounded-3xl p-5 sm:p-8" style={delay(180)} aria-label={journey.timelineLabel}>
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">{journey.timelineTitle}</span>
          <span className="text-sm text-paper/55">
            <strong className="font-semibold text-lime">{formatDuration(totalMonths)}</strong> {journey.totalLabel}
          </span>
        </figcaption>

        <ol className="mt-8 space-y-5 md:space-y-3">
          {steps.map((step, index) => (
            <li key={step.company} className="grid gap-2 md:grid-cols-[15rem_minmax(0,1fr)] md:items-center md:gap-6">
              <div className="flex items-baseline justify-between gap-3 md:block">
                <p className={`text-sm font-semibold leading-snug ${step.current ? "text-lime" : "text-paper/85"}`}>{step.role}</p>
                <p className="shrink-0 font-mono text-[11px] text-paper/45 md:mt-0.5">{formatDuration(step.end - step.start)}</p>
              </div>
              <div className="relative h-8" title={`${step.role} · ${step.date}`}>
                {gridLines}
                <div
                  className={`career-segment absolute inset-y-1 rounded-full ${step.current ? "bg-lime shadow-[0_0_24px_-4px_rgba(212,255,58,0.6)]" : "bg-paper/25"}`}
                  style={{ left: `${percent(step.start)}%`, width: `max(${percent(step.end) - percent(step.start)}%, 0.5rem)`, ...delay(300 + index * 110) }}
                >
                  {step.current && <span className="status-dot absolute right-1.5 top-1/2 -translate-y-1/2 bg-ground!" aria-hidden="true" />}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid md:grid-cols-[15rem_minmax(0,1fr)] md:gap-6" aria-hidden="true">
          <span className="hidden md:block" />
          <div className="relative h-4 font-mono text-[11px] text-paper/40">
            {years.slice(0, -1).map((year, index) => (
              <span key={year} className={`absolute ${index % 2 === 1 ? "hidden sm:inline" : ""}`} style={{ left: `${percent(monthIndex([year, 1]))}%` }}>
                {year}
              </span>
            ))}
          </div>
        </div>
      </figure>

      <ol className="relative mt-20">
        <span aria-hidden="true" className="absolute bottom-6 left-2.75 top-3 w-px bg-linear-to-b from-lime via-paper/15 to-paper/5" />
        {journey.jobs.map((job, index) => {
          const company = jobs[index];
          const current = index === 0;
          return (
            <li key={company.company} className="rise relative grid gap-3 pb-14 pl-12 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-10" style={delay(index * 70)}>
              <span aria-hidden="true" className={`absolute left-0 top-1.5 grid h-6 w-6 place-items-center rounded-full border ${current ? "border-lime bg-lime" : "border-paper/25 bg-ground"}`}>
                {current && <span className="status-dot h-2! w-2! bg-ground!" />}
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-paper/45">{job.date}</p>
                {current && <span className="mt-3 inline-block rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ground">{journey.here}</span>}
              </div>
              <div>
                <p className="font-mono text-xs text-paper/30">{pad(journey.jobs.length - index)}</p>
                <h2 className={`mt-1 text-2xl font-bold tracking-[-0.03em] sm:text-3xl ${current ? "text-paper" : "text-paper/85"}`}>{job.role}</h2>
                <p className="mt-2 text-sm text-paper/50">
                  <span className="text-paper/80">{company.company}</span> · {company.city}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-paper/60">{job.summary}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="rise mt-20 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="card rounded-3xl p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">{journey.degreeLabel}</p>
          <p className="mt-4 text-2xl font-bold tracking-[-0.03em] text-paper">{journey.degree}</p>
          <p className="mt-1 text-paper/60">{degree.school}</p>
          <p className="mt-4 font-mono text-xs text-paper/40">{degree.period}</p>
        </div>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn-line inline-flex items-center justify-center gap-2 self-stretch rounded-3xl px-6 py-5 text-sm font-medium md:max-w-60 md:flex-col md:text-center">
          <Icon name="linkedin" className="h-6 w-6" />
          {journey.linkedin}
        </a>
      </div>

      <NextLink eyebrow={t.nav.next} title={t.nav.projects} path="/projetos" />
    </>
  );
}
