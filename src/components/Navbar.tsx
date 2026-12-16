"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { navLinks, resumeDownloadName, resumeDownloadPath } from "@/lib/site";

const sectionLinks = navLinks.filter((link) => link.id !== "home");

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ivory/95">
        <div className="page-gutter flex h-16 items-center gap-4">
          <a href="#home" className="flex shrink-0 items-center gap-3 text-[13px] font-medium tracking-[0.16em] whitespace-nowrap text-ink uppercase">
            Ashwini Raut
            <span className="size-1.5 rounded-full bg-vermilion" aria-hidden="true" />
          </a>
          <span className="hidden h-5 w-px bg-ink/20 lg:block" aria-hidden="true" />

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:gap-5 lg:flex" aria-label="Primary">
            {sectionLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                aria-current={active === link.id ? "true" : undefined}
                className={`text-[11px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors xl:text-[12px] xl:tracking-[0.14em] ${
                  active === link.id ? "text-vermilion" : "text-ink hover:text-vermilion"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
            <p className="hidden items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-[11px] tracking-[0.14em] text-ink uppercase lg:flex">
              <span className="size-1.5 rounded-full bg-[#2f9e44]" aria-hidden="true" />
              Available
            </p>
            <a
              href={resumeDownloadPath}
              download={resumeDownloadName}
              className="hidden items-center gap-1.5 bg-ink px-3 py-2 text-[11px] tracking-[0.14em] text-ivory uppercase lg:inline-flex"
            >
              Résumé
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center text-ink lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <nav
          id={menuId}
          className="fixed inset-0 z-40 flex flex-col bg-ivory px-6 pt-24 pb-10 lg:hidden"
          aria-label="Mobile"
        >
          <ol className="flex flex-1 flex-col justify-center gap-1">
            {navLinks.map((link, index) => (
              <li key={link.id}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  className="flex items-baseline gap-4 py-1 font-serif text-4xl tracking-tight text-ink"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-sans text-xs tracking-[0.16em] text-vermilion">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ol>
          <div className="flex items-center justify-between border-t border-line pt-5 text-[12px] tracking-[0.14em] uppercase">
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#2f9e44]" aria-hidden="true" />
              Available
            </p>
            <a href={resumeDownloadPath} download={resumeDownloadName} onClick={() => setOpen(false)}>
              Résumé
            </a>
          </div>
        </nav>
      ) : null}
    </>
  );
}
