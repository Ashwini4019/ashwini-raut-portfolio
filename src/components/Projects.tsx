import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { projects, projectsIntro, type Project } from "@/lib/site";

function ProjectLink({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <span className="text-sm text-muted" aria-disabled="true">
        {label} — pending
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm text-ink underline decoration-vermilion underline-offset-4"
    >
      {label}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </a>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const imageFirst = index % 2 === 1;

  const copy = (
    <div className={imageFirst ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}>
      <p className="text-[11px] tracking-[0.2em] text-vermilion uppercase">Live site</p>
      <h3 className="mt-3 font-serif text-4xl leading-none tracking-[-0.03em] sm:text-5xl">{project.title}</h3>
      <p className="mt-5 max-w-md text-sm leading-7 text-ink">{project.description}</p>
      <p className="mt-6 text-sm text-muted">{project.stack.join("  /  ")}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <ProjectLink href={project.githubUrl} label="GitHub" />
        <ProjectLink href={project.liveUrl} label="Live demo" />
      </div>
    </div>
  );

  const frame = (
    <figure
      className={`relative aspect-[3/4] overflow-hidden border border-ink bg-ivory ${
        imageFirst ? "lg:col-span-5" : "lg:col-span-5 lg:col-start-8"
      }`}
    >
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 42vw, 100vw"
      />
      <span className="absolute top-4 left-4 z-10 h-4 w-px bg-ivory" aria-hidden="true" />
      <span className="absolute top-4 left-4 z-10 h-px w-4 bg-ivory" aria-hidden="true" />
      <span className="absolute right-4 bottom-4 z-10 h-4 w-px bg-ivory" aria-hidden="true" />
      <span className="absolute right-4 bottom-4 z-10 h-px w-4 bg-ivory" aria-hidden="true" />
      <figcaption className="absolute bottom-4 left-4 z-10 bg-ivory px-2">
        <span className="font-serif text-5xl leading-none text-vermilion italic">{number}</span>
      </figcaption>
    </figure>
  );

  return (
    <article className="section-border">
      <div className="page-gutter grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-16">
        {imageFirst ? (
          <>
            {frame}
            {copy}
          </>
        ) : (
          <>
            {copy}
            {frame}
          </>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-border pt-24 pb-8 sm:pt-32">
      <div className="page-gutter">
        <Reveal>
          <div className="grid gap-6 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] tracking-[0.22em] text-muted uppercase">04 — Selected work</p>
              <h2 id="projects-heading" className="mt-4 font-serif text-5xl tracking-[-0.03em] sm:text-6xl">
                Projects
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-muted lg:col-span-4 lg:col-start-9 lg:pt-10">{projectsIntro}</p>
          </div>
        </Reveal>
      </div>
      {projects.map((project, index) => (
        <ProjectRow key={project.id} project={project} index={index} />
      ))}
    </section>
  );
}
