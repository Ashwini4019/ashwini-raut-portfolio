import { navLinks, profile } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const links = navLinks.filter((link) => link.id !== "home");

  return (
    <footer className="section-border">
      <div className="page-gutter py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-3xl leading-tight italic">
              <span className="text-vermilion">{profile.role}</span>
              <span className="mt-1 block text-ink">Frontend Engineer</span>
            </p>
            <p className="mt-4 text-sm leading-6">{profile.location}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-6 inline-block text-lg underline decoration-vermilion underline-offset-4"
            >
              {profile.email}
            </a>
          </div>
          <nav aria-label="Footer" className="lg:col-span-6 lg:col-start-7">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm tracking-[0.14em] text-ink uppercase underline decoration-transparent underline-offset-4 hover:decoration-vermilion"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-16 text-[12px] tracking-[0.16em] uppercase">
          © {year}
        </p>
      </div>
    </footer>
  );
}
