import Link from "next/link";
import { mainNav } from "@/content/navigation";
import { mailto, site } from "@/content/site";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Edge } from "@/components/ui/Edge";
import { Sticker } from "@/components/ui/Sticker";

const stickers = [
  { href: "/initiatives", title: "What\nwe run", ring: "Initiatives", tone: "orchid" },
  { href: "/events", title: "Events", ring: "Sessions · Talks · Pitches", tone: "periwinkle" },
  { href: "/members", title: "The\nteam", ring: "Members", tone: "stone" },
  { href: "/contact", title: "Say\nhi", ring: "Contact E-Cell REC", tone: "sand" },
] as const;

/**
 * Footer after sweet-tape.com's closing frame: the grey-lilac page hangs into
 * a near-black footer, the name is set on an arc, and the main destinations are
 * stickers along the bottom.
 */
export function Footer() {
  return (
    <footer id="site-footer" className="on-dark relative overflow-x-clip bg-charcoal text-paper">
      <Edge shape="hang" className="-mt-px text-paper" />

      <nav aria-label="Footer" className="container-x mt-8">
        <ul className="flex flex-wrap justify-between gap-x-6">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="touch-target font-display text-heading uppercase hover:text-accent">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* The name on an arc. Real text for assistive tech sits in the sr-only span. */}
      <div className="container-x mt-8">
        <span className="sr-only">{site.name}</span>
        <svg aria-hidden viewBox="0 0 1000 300" className="block w-full">
          <defs>
            <path id="footer-arc" d="M60 290 Q 500 20 940 290" />
          </defs>
          <text className="fill-accent font-display" fontSize="190" fontWeight="800" textAnchor="middle">
            <textPath href="#footer-arc" startOffset="50%">
              {site.name.toUpperCase()}
            </textPath>
          </text>
        </svg>
      </div>

      <ul className="container-x -mt-[4vw] grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-8">
        {stickers.map((s) => (
          <li key={s.href}>
            <Sticker href={s.href} title={s.title} ring={s.ring} tone={s.tone} spin={120} ariaLabel={s.ring} className="mx-auto w-full max-w-[14rem]" />
          </li>
        ))}
      </ul>

      <div className="container-x mt-16 grid gap-8 text-sm md:grid-cols-3">
        <div>
          <a href={mailto()} className="touch-target break-all underline decoration-line underline-offset-4 hover:decoration-paper">
            {site.contact.email}
          </a>
          <address className="not-italic text-muted">
            {site.location.name}
            {site.location.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
        </div>
        <SocialLinks links={site.socials} />
        <div className="flex flex-col items-start md:items-end">
          <a href="#top" className="touch-target hover:text-accent">Back to top</a>
          <p className="text-muted">© {new Date().getFullYear()} {site.name}, {site.institution}</p>
        </div>
      </div>
      <div className="pb-[max(2rem,env(safe-area-inset-bottom))]" />
    </footer>
  );
}
