import Icon, { type IconName } from "../components/Icon";
import NextLink from "../components/NextLink";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { certifications, delay, pad, stack } from "../data";
import { useI18n } from "../i18n-context";

// Order matches t.skills.personal
const personalIcons: IconName[] = ["target", "layers", "terminal", "activity", "sparkles"];

export default function Skills() {
  const { t } = useI18n();
  const skills = t.skills;

  const latestYear = certifications[0].year;
  const recentCount = certifications.filter((cert) => cert.year === latestYear).length;

  return (
    <>
      <PageHeader number={5} label={t.nav.skills} titleStart={skills.titleStart} titleAccent={skills.titleAccent} description={skills.description} />

      <section className="mt-20">
        <SectionTitle>{skills.personalTitle}</SectionTitle>
        <ul className="mt-8 grid gap-4 md:grid-cols-6">
          {skills.personal.map((skill, index) => {
            const wide = index < 2;
            return (
              <li
                key={skill.title}
                className={`rise card card-hover flex flex-col rounded-3xl p-6 sm:p-7 ${wide ? "md:col-span-3" : "md:col-span-2"} ${index === 0 ? "skill-hero" : ""}`}
                style={delay(160 + index * 60)}
              >
                <div className="flex items-center justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-full ${index === 0 ? "bg-ground text-lime" : "bg-lime/10 text-lime"}`}>
                    <Icon name={personalIcons[index]} className="h-5 w-5" />
                  </span>
                  <span className={`font-mono text-sm ${index === 0 ? "text-ground/50" : "text-paper/30"}`}>{pad(index + 1)}</span>
                </div>
                <h3 className={`mt-10 font-bold tracking-[-0.03em] ${wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>{skill.title}</h3>
                <p className={`mt-3 leading-relaxed ${index === 0 ? "text-ground/70" : "text-paper/55"}`}>{skill.description}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-24">
        <SectionTitle>{skills.stackTitle}</SectionTitle>
        <ul className="rise card mt-8 grid overflow-hidden rounded-3xl md:grid-cols-2">
          {skills.areas.map((item, index) => (
            <li key={item.title} className={`border-paper/10 p-6 sm:p-8 ${index > 0 ? "border-t" : ""} ${index === 1 ? "md:border-l md:border-t-0" : ""} ${index === 3 ? "md:border-l" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime/10 text-lime">
                  <Icon name={stack[index].icon} className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-paper">{item.title}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-paper/55">{item.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {stack[index].tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-paper/15 px-3.5 py-1.5 text-sm font-medium text-paper/85">
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24">
        <SectionTitle aside={skills.certsRecent(recentCount, latestYear)}>{skills.certsTitle}</SectionTitle>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const recent = cert.year === latestYear;
            return (
              <li key={cert.name} className="rise card card-hover flex flex-col justify-between gap-8 rounded-3xl p-6" style={delay(index * 50)}>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/45">{cert.issuer}</p>
                  <span className={`outline-number text-3xl font-extrabold leading-none tracking-tighter ${recent ? "outline-number-lime" : ""}`}>{cert.year}</span>
                </div>
                <p className="flex items-start gap-2.5 text-lg font-semibold leading-snug text-paper">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-lime" />
                  {cert.name}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <NextLink eyebrow={t.nav.home} title="Igor Rodrigues" path="/" />
    </>
  );
}
