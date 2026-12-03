import NextLink from "../components/NextLink";
import PageHeader from "../components/PageHeader";
import ProjectArt from "../components/ProjectArt";
import ToolList from "../components/ToolList";
import { delay, pad, projectTools } from "../data";
import { useI18n } from "../i18n-context";

export default function Projects() {
  const { t } = useI18n();
  const projects = t.projects;

  return (
    <>
      <PageHeader number={4} label={t.nav.projects} titleStart={projects.titleStart} titleAccent={projects.titleAccent} description={projects.description} />

      <ol className="mt-16 grid gap-6">
        {projects.items.map((project, index) => (
          <li key={project.title} className="rise" style={delay(160 + index * 80)}>
            <article className="card overflow-hidden rounded-4xl p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="text-paper/35">{pad(index + 1)}</span>
                    <span className="h-px w-6 bg-paper/20" />
                    <span className="text-lime">{project.category}</span>
                  </p>
                  <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-paper sm:text-3xl">{project.title}</h2>
                  <p className="mt-4 leading-relaxed text-paper/60">{project.summary}</p>
                </div>

                <div className="flex flex-col justify-end gap-6">
                  <dl className="flex flex-wrap gap-x-8 gap-y-4">
                    {project.highlights.map((highlight) => (
                      <div key={highlight.label}>
                        <dt className="sr-only">{highlight.label}</dt>
                        <dd>
                          <span className="block text-2xl font-bold tracking-[-0.03em] text-lime">{highlight.value}</span>
                          <span className="mt-0.5 block text-xs text-paper/50">{highlight.label}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="art-panel mt-8 rounded-3xl border border-paper/8 p-3 sm:p-6">
                <div className="mx-auto max-w-3xl">
                  <ProjectArt index={index} art={projects.art} label={project.title} />
                </div>
              </div>

              <ToolList tools={projectTools[index]} />
            </article>
          </li>
        ))}
      </ol>

      <NextLink eyebrow={t.nav.next} title={t.nav.skills} path="/habilidades" />
    </>
  );
}
