import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import portrait from "@/assets/PROFESSIONAL PICTURE.jpeg";
import { profile, resumeDownloadName, resumeDownloadPath } from "@/lib/site";

const disciplines = ["React.js", "Next.js", "TypeScript"] as const;

export function Hero() {
  return (
    <section id="home" className="pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="page-gutter grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div className="hero-line flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-serif text-3xl leading-none text-vermilion">01</p>
            <span className="h-px w-12 bg-vermilion" aria-hidden="true" />
            <p className="text-[11px] tracking-[0.16em] text-ink uppercase sm:text-[12px]">
              Frontend Developer / Software Engineer
            </p>
          </div>

          <h1 className="hero-line mt-6 max-w-xl font-serif text-[clamp(1.75rem,2.4vw,2.35rem)] leading-[1.3] font-normal tracking-[-0.02em] text-ink [animation-delay:80ms]">
            Hi, I&apos;m Ashwini Raut, a Frontend Developer with 2+ years of experience building responsive,
            user-friendly web applications using React.js, Next.js, and TypeScript.
          </h1>

          <p className="hero-line mt-5 max-w-xl text-base leading-7 text-ink [animation-delay:140ms]">
            I enjoy turning ideas into clean, functional user interfaces, building reusable components, integrating
            APIs, and creating seamless user experiences.
          </p>

          <p className="hero-line mt-6 flex items-center gap-2 text-sm text-ink [animation-delay:180ms]">
            <span className="size-1.5 rounded-full bg-[#2f9e44]" aria-hidden="true" />
            Available for opportunities
          </p>

          <ul className="hero-line mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-line py-4 [animation-delay:220ms]">
            {disciplines.map((item) => (
              <li key={item} className="text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>

          <div className="hero-line mt-6 flex flex-wrap items-center gap-3 [animation-delay:260ms]">
            <a
              href="#projects"
              className="inline-flex h-11 items-center gap-2 bg-vermilion px-5 text-[12px] tracking-[0.14em] text-ivory uppercase"
            >
              Explore my work
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={resumeDownloadPath}
              download={resumeDownloadName}
              className="inline-flex h-11 items-center gap-2 border border-ink bg-ivory px-5 text-[12px] tracking-[0.14em] text-ink uppercase"
            >
              <Download className="size-4" aria-hidden="true" />
              Download résumé
            </a>
          </div>
        </div>

        <figure className="hero-line lg:col-span-5 [animation-delay:120ms]">
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[auto_1fr]">
            <p className="hidden self-center text-[11px] tracking-[0.28em] text-ink uppercase [writing-mode:vertical-rl] lg:block">
              {profile.name} / Frontend Developer
            </p>
            <div className="relative">
              <span className="absolute -top-4 -right-2 z-0 h-14 w-8 bg-vermilion" aria-hidden="true" />
              <div className="relative z-10 aspect-[4/5] bg-[#d9d9d9]">
                <Image
                  src={portrait}
                  alt="Portrait of Ashwini Raut"
                  fill
                  preload
                  fetchPriority="high"
                  className="object-cover object-[center_18%]"
                  sizes="(min-width: 1024px) 34vw, 100vw"
                />
              </div>
              <p className="absolute -right-1 -bottom-1 z-20 flex size-16 items-center justify-center bg-vermilion font-serif text-2xl text-ivory sm:size-[4.5rem] sm:text-3xl">
                01
              </p>
            </div>
          </div>
          <figcaption className="mt-4 text-[11px] tracking-[0.18em] text-ink uppercase lg:hidden">
            {profile.name} / Frontend Developer
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
