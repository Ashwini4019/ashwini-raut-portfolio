import { education } from "@/lib/site";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="section-border py-20 sm:py-24">
      <div className="page-gutter grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] tracking-[0.22em] text-muted uppercase">05 — Study</p>
          <h2 id="education-heading" className="mt-4 font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
            Education
          </h2>
        </div>
        <dl className="lg:col-span-8">
          {education.map((item) => (
            <div key={item.title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <dt className="font-serif text-2xl leading-snug">{item.title}</dt>
                <dd className="mt-2 text-sm text-muted">{item.organization}</dd>
              </div>
              <dd className="text-sm sm:text-right">
                <p>{item.period}</p>
                {item.detail ? <p className="mt-1 text-vermilion">{item.detail}</p> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
