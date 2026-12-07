"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Learning paths", href: "#paths" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Why Bhai", href: "#about" },
  { label: "Community", href: "#community" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-line/80 bg-brand-paper/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#hero" className="flex items-center gap-3" aria-label="Bhai home">
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg`}
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
          />
          <span className="text-lg font-semibold tracking-tight text-brand-ink">
            Bhai<span className="text-brand-purple">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-muted transition hover:text-brand-purple"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-brand-purple px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-purple-dark"
          >
            Ask Bhai
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2 text-brand-ink hover:bg-white md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-brand-line bg-brand-paper px-5 pb-5 pt-2 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-brand-ink hover:bg-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-brand-purple px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Ask Bhai
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
