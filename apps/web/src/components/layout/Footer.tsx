import Link from "next/link";
import { ArrowUp, MapPin } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { mailto, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="dark-surface relative overflow-hidden bg-ink text-paper"
    >
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 size-[36rem] rounded-full bg-iris/20 blur-[140px]" />

      <div className="container-x relative pt-20 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/70">
              The Entrepreneurship Cell of {site.institution}. A community of
              builders, founders and ambitious thinkers.
            </p>
            <SocialLinks links={site.socials} tone="dark" className="mt-8" />
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-muted-dark">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              <li>
                <Link href="/" className="text-paper/80 transition-colors hover:text-lavender">
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper/80 transition-colors hover:text-lavender">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-muted-dark">Say hello</p>
            <a
              href={mailto()}
              className="mt-5 inline-block break-all font-display text-2xl tracking-tight underline decoration-paper/25 underline-offset-8 transition-colors hover:text-lavender hover:decoration-lavender"
            >
              {site.contact.email}
            </a>
            <a
              href={site.location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex gap-3 text-paper/70 transition-colors hover:text-paper"
            >
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-lavender" />
              <span>
                {site.location.name}
                {site.location.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </span>
            </a>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          className="mt-20 select-none whitespace-nowrap font-display text-[17vw] font-semibold leading-[0.8] tracking-[-0.06em] text-paper/[0.07] md:mt-28 2xl:text-[16rem]"
        >
          E-Cell REC
        </p>

        <div className="flex flex-col gap-4 border-t border-paper/10 py-6 text-sm text-muted-dark sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.fullName}
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-paper">
            Back to top
            <ArrowUp aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
