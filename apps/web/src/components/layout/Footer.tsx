import Link from "next/link";
import { mainNav } from "@/content/navigation";
import { mailto, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer id="site-footer" className="on-dark bg-ink text-paper">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold tracking-[-0.03em]">E-Cell REC</p>
          <p className="mt-4 max-w-sm text-muted-dark">
            The Entrepreneurship Cell of {site.institution}. We run workshops,
            talks, competitions and mentorship for students who want to start
            something.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="font-sans text-sm text-muted-dark">Pages</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-1">
            <li>
              <Link href="/" className="hover:text-lavender">Home</Link>
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-lavender">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="font-sans text-sm text-muted-dark">Follow</h2>
          <SocialLinks links={site.socials} className="mt-4" />
        </div>

        <div className="md:col-span-3">
          <h2 className="font-sans text-sm text-muted-dark">Contact</h2>
          <a
            href={mailto()}
            className="mt-4 block break-all underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
          >
            {site.contact.email}
          </a>
          <address className="mt-4 not-italic text-muted-dark">
            {site.location.name}
            {site.location.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <a
            href={site.location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-lavender underline underline-offset-4"
          >
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-paper/10 py-6 text-sm text-muted-dark sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}, {site.institution}</p>
        <a href="#top" className="hover:text-paper">Back to top</a>
      </div>
    </footer>
  );
}
