import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import Logo from "./Logo";
import { nav, TAGLINE } from "@/lib/site";

const explore = [
  { label: "Learning paths", href: "/paths/" },
  { label: "Projects", href: "/build/" },
  { label: "Contact", href: "/contact/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-brand-muted">{TAGLINE}</p>
          <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">
            Follow Bhai
          </p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">Explore</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-brand-muted transition hover:text-brand-purple">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">More</p>
          <ul className="mt-4 space-y-2.5">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-brand-muted transition hover:text-brand-purple">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="border-t border-brand-line pt-6 text-xs text-brand-muted md:col-span-3">
          © {new Date().getFullYear()} Bhai.AI. Made with care for curious minds.
        </p>
      </div>
    </footer>
  );
}
