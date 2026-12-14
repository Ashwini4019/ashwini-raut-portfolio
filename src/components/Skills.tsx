import { Reveal } from "./Reveal";
import { skillGroups } from "@/lib/site";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-border py-24 sm:py-32">
      <div className="page-gutter">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-muted uppercase">02 — Index</p>
              <h2 id="skills-heading" className="mt-4 font-serif text-5xl leading-none tracking-[-0.03em] sm:text-6xl">
                Skills
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-muted sm:text-right">
              A working index of the languages, frameworks, and tools used in development, training, and testing.
            </p>
          </div>
        </Reveal>

        <ol className="mt-14">
          {skillGroups.map((group, index) => (
            <li key={group.title} className="group border-t border-line last:border-b">
              <div className="grid gap-3 py-6 transition-colors duration-200 group-hover:text-vermilion sm:grid-cols-[5.5rem_minmax(0,13rem)_1fr] sm:items-baseline sm:gap-8 sm:py-7">
                <span className="font-serif text-2xl text-vermilion italic">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-[13px] tracking-[0.16em] text-ink uppercase group-hover:text-vermilion">
                  {group.title}
                </h3>
                <p className="font-serif text-xl leading-snug text-ink sm:text-2xl">{group.skills.join("  /  ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
