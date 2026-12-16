import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { education, experience, profile, resumeDownloadName, resumeDownloadPath, resumeSummary, skillGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Ashwini Raut, Software Developer. Experience with React.js, Next.js, TypeScript, and web application testing.",
};

export default function ResumePage() {
  return (
    <div className="resume-sheet min-h-full bg-ivory px-4 py-8 text-ink sm:px-6 sm:py-12">
      <div className="resume-toolbar mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-sm font-medium text-vermilion underline-offset-4 hover:underline">
          Back to portfolio
        </Link>
        <a
          href={resumeDownloadPath}
          download={resumeDownloadName}
          className="inline-flex items-center gap-2 bg-ink px-3.5 py-2 text-sm font-medium text-ivory"
        >
          <Download className="size-4" aria-hidden="true" />
          Download PDF
        </a>
      </div>

      <article className="resume-paper mx-auto max-w-3xl bg-white px-6 py-10 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.45)] sm:px-12 sm:py-14">
        <header className="border-b border-[#d7dfeb] pb-5">
          <h1 className="font-serif text-4xl font-normal tracking-tight text-ink">Ashwini Raut</h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.14em] text-vermilion uppercase">
            {profile.role}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm leading-6 text-muted">
            <span>{profile.phoneDisplay}</span>
            <a className="underline-offset-2 hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <span>{profile.location}</span>
          </p>
          <p className="mt-1 text-sm text-vermilion">
            <a href={profile.linkedinUrl} className="underline-offset-2 hover:underline">
              {profile.linkedinUrl}
            </a>
          </p>
        </header>

        <section className="mt-6" aria-labelledby="resume-summary">
          <h2 id="resume-summary" className="text-sm font-semibold tracking-[0.14em] text-vermilion uppercase">
            Professional summary
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-ink">
            {resumeSummary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-6" aria-labelledby="resume-skills">
          <h2 id="resume-skills" className="text-sm font-semibold tracking-[0.14em] text-vermilion uppercase">
            Technical skills
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-6 text-ink">
            {skillGroups.map((group) => (
              <li key={group.title}>
                <span className="font-semibold">{group.title}: </span>
                {group.skills.join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6" aria-labelledby="resume-experience">
          <h2 id="resume-experience" className="text-sm font-semibold tracking-[0.14em] text-vermilion uppercase">
            Professional experience
          </h2>
          <div className="mt-3 space-y-5">
            {experience.map((job) => (
              <article key={`${job.role}-${job.period}`}>
                <h3 className="text-base font-semibold text-ink">{job.role}</h3>
                <p className="text-sm text-ink">{job.organization}</p>
                <p className="text-sm text-muted">
                  {job.mode} · {job.location} · {job.period}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-ink">
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6" aria-labelledby="resume-education">
          <h2 id="resume-education" className="text-sm font-semibold tracking-[0.14em] text-vermilion uppercase">
            Education and certification
          </h2>
          <div className="mt-3 space-y-4">
            {education.map((item) => (
              <article key={item.title}>
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-ink">{item.organization}</p>
                <p className="text-sm text-muted">
                  {item.period}
                  {item.detail ? ` · ${item.detail}` : ""}
                </p>
              </article>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
