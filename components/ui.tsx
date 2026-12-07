import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Level } from "@/lib/content/types";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  external?: boolean;
  className?: string;
};

const buttonStyles = {
  primary: "bg-brand-purple text-white hover:bg-brand-purple-dark",
  secondary:
    "border border-brand-line bg-white text-brand-ink hover:border-brand-purple/50 hover:text-brand-purple",
  dark: "bg-white text-brand-ink hover:bg-brand-paper",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold transition ${buttonStyles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function TextLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const classes =
    "inline-flex items-center gap-1.5 text-sm font-semibold text-brand-purple transition hover:text-brand-ink";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
    </Link>
  );
}

const levelStyles: Record<Level, string> = {
  Beginner: "bg-brand-mint text-[#1f5a43]",
  Intermediate: "bg-[#fdf1d6] text-[#7a5a00]",
  Advanced: "bg-brand-lilac text-brand-purple-dark",
};

export function LevelBadge({ level }: { level: Level }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${levelStyles[level]}`}
    >
      {level}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-brand-line bg-brand-paper px-2.5 py-1 text-xs font-medium text-brand-muted">
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  description,
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-brand-ink sm:text-4xl">
        {title} {muted && <span className="text-brand-muted">{muted}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-brand-muted sm:text-lg">{description}</p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-brand-line bg-white pb-12 pt-32 sm:pb-16 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.03em] text-brand-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-brand-muted">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function Breadcrumb({
  trail,
}: {
  trail: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-muted">
        {trail.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="hover:text-brand-purple">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-brand-ink">
                {item.label}
              </span>
            )}
            {i < trail.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-brand-line bg-white p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-brand-ink">{title}</h3>
      <p className="mt-2 max-w-xl text-sm leading-6 text-brand-muted">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
