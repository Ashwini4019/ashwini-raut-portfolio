import { hirePoints, profile, resumeDownloadName, resumeDownloadPath } from "@/lib/site";

export function Hire() {
  return (
    <section id="hire" aria-labelledby="hire-heading" className="section-border py-20 sm:py-28">
      <div className="page-gutter">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] text-muted uppercase">06 — Hire</p>
            <h2
              id="hire-heading"
              className="mt-5 font-serif text-[clamp(3rem,6vw,5.4rem)] leading-[0.9] tracking-[-0.03em]"
            >
              Want to <span className="text-vermilion italic">hire me?</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7">
              Based in {profile.location}. Available for product and client interface work.
            </p>
          </div>

          <ol className="border-t border-ink lg:col-span-7 lg:border-t-0">
            {hirePoints.map((point, index) => (
              <li
                key={point.title}
                className="grid gap-2 border-t border-line py-6 first:border-t-0 sm:grid-cols-[3.5rem_auto_1fr] sm:items-baseline sm:gap-6 lg:first:border-t"
              >
                <span className="font-serif text-lg text-vermilion italic">0{index + 1}</span>
                <h3 className="text-sm tracking-[0.14em] whitespace-nowrap uppercase">{point.title}</h3>
                <p className="text-sm leading-6 text-muted">{point.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-6 border-t border-ink pt-8 sm:flex-row sm:items-end sm:justify-between">
          <a
            href={`mailto:${profile.email}?subject=${encodeURIComponent("Hiring Ashwini Raut")}`}
            className="font-serif text-3xl leading-none text-ink underline decoration-vermilion underline-offset-8 sm:text-4xl"
          >
            {profile.email}
          </a>
          <a
            href={resumeDownloadPath}
            download={resumeDownloadName}
            className="text-sm tracking-[0.14em] text-ink uppercase underline decoration-transparent underline-offset-4 hover:decoration-vermilion"
          >
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}
