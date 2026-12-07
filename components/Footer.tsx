import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import SocialLinks from "@/components/SocialLinks";

const links = [
  { label: "Learning paths", href: "#paths" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Why Bhai", href: "#about" },
  { label: "Get in touch", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <a href="#hero" className="inline-flex items-center gap-3">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg`}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-lg font-semibold text-brand-ink">
              Bhai<span className="text-brand-purple">.</span>
            </span>
          </a>
          <p className="mt-4 max-w-md text-sm leading-6 text-brand-muted">
            A friendly place to make sense of AI, build something useful, and
            keep learning at your own pace.
          </p>
          <p className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink">
            Follow Bhai
          </p>
          <SocialLinks />
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-muted transition hover:text-brand-purple"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5 border-t border-brand-line pt-6 text-xs text-brand-muted md:col-span-2">
          <span>© {new Date().getFullYear()} Bhai. Made with</span>
          <Heart className="h-3 w-3 fill-brand-orange text-brand-orange" />
          <span>for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
