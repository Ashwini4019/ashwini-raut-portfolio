import { profile } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-border py-24 sm:py-32">
      <div className="page-gutter">
        <p className="text-[11px] tracking-[0.22em] text-muted uppercase">07 — Contact</p>
        <h2
          id="contact-heading"
          className="mt-6 max-w-[12ch] font-serif text-[clamp(3.2rem,8vw,7rem)] leading-[0.9] font-normal tracking-[-0.04em]"
        >
          Have a project in mind?
        </h2>
        <p className="mt-3 max-w-[16ch] font-serif text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[0.95] text-vermilion italic">
          Let&apos;s build something meaningful.
        </p>

        <div className="mt-14 grid gap-8 border-t border-ink pt-8 sm:grid-cols-3">
          <a href={`mailto:${profile.email}`} className="group block">
            <span className="text-[11px] tracking-[0.18em] text-muted uppercase">Email</span>
            <span className="mt-2 block text-lg underline decoration-transparent underline-offset-4 transition group-hover:decoration-vermilion">
              {profile.email}
            </span>
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="text-[11px] tracking-[0.18em] text-muted uppercase">LinkedIn</span>
            <span className="mt-2 block text-lg underline decoration-transparent underline-offset-4 transition group-hover:decoration-vermilion">
              {profile.linkedinLabel}
            </span>
          </a>
          <div>
            <span className="text-[11px] tracking-[0.18em] text-muted uppercase">GitHub</span>
            {profile.githubUrl ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-lg underline decoration-transparent underline-offset-4 hover:decoration-vermilion"
              >
                {profile.githubLabel}
              </a>
            ) : (
              <p className="mt-2 text-lg text-muted">Profile link not added</p>
            )}
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">
          <a href={profile.phoneHref} className="text-ink underline decoration-transparent underline-offset-4 hover:decoration-vermilion">
            {profile.phoneDisplay}
          </a>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          {profile.location}
        </p>
      </div>
    </section>
  );
}
