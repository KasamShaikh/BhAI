import type { ReactNode } from "react";
import { Facebook, Github, Instagram, Linkedin, Youtube } from "lucide-react";

type Social = { label: string; href: string; icon: ReactNode };

const iconClass = "h-[18px] w-[18px]";

// Brand marks that lucide-react does not ship.
const XIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const WhatsAppIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={iconClass}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zM20.5 3.49A11.8 11.8 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.44-8.42z" />
  </svg>
);

// Fill in a URL to show that platform. Entries with an empty href stay hidden.
const socials: Social[] = [
  { label: "YouTube", href: "https://youtube.com/@mekasamshaikh", icon: <Youtube className={iconClass} /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/showcase/bhai-ai/home/", icon: <Linkedin className={iconClass} /> },
  { label: "X", href: "https://x.com/AskBhaiAI", icon: XIcon },
  { label: "GitHub", href: "https://github.com/KasamShaikh", icon: <Github className={iconClass} /> },
  { label: "Facebook", href: "", icon: <Facebook className={iconClass} /> },
  { label: "WhatsApp Channel", href: "", icon: WhatsAppIcon },
  { label: "Instagram", href: "", icon: <Instagram className={iconClass} /> },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  const visible = socials.filter((s) => s.href);

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {visible.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bhai on ${s.label}`}
            title={s.label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-white text-brand-ink transition hover:-translate-y-0.5 hover:border-brand-purple hover:bg-brand-purple hover:text-white"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}
