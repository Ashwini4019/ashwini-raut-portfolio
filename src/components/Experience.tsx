import { Reveal } from "./Reveal";
import { experience } from "@/lib/site";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-border py-24 sm:py-32">
      <div className="page-gutter">
        <Reveal>
          <p className="text-[11px] tracking-[0.22em] text-muted uppercase">03 — Career</p>
          <h2
            id="experience-heading"
            className="mt-4 max-w-[12ch] font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-7xl"
          >
            Professional experience
          </h2>
        </Reveal>
      </div>

      <div className="mt-16">
        {experience.map((job, index) => (
          <article key={`${job.role}-${job.period}`} className="section-border">
            <div className="page-gutter grid gap-6 py-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-serif text-4xl text-vermilion italic">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-6 text-sm leading-6">{job.period}</p>
                <p className="mt-1 text-sm text-muted">
                  {job.mode}
                  <span className="px-1.5 text-line" aria-hidden="true">
                    /
                  </span>
                  {job.location}
                </p>
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <h3 className="font-serif text-3xl leading-tight tracking-[-0.02em] sm:text-4xl">{job.role}</h3>
                <p className="mt-3 text-[13px] tracking-[0.14em] uppercase">{job.organization}</p>
                <ul className="mt-8 max-w-2xl space-y-4">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="grid grid-cols-[1rem_1fr] gap-3 text-sm leading-6 text-ink">
                      <span className="mt-2 h-px w-3 bg-vermilion" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
