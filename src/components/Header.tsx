"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Aggrandize Africa home">
          <Image src="/brand/emblem-red.png" alt="" width={40} height={40} priority />
          <span className="font-display text-[17px] font-bold leading-none tracking-tight text-brand">
            AGGRANDIZE
            <span className="block text-[11px] font-semibold tracking-[0.42em] text-charcoal">AFRICA</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-md px-3 py-2 text-[15px] font-semibold text-charcoal hover:text-brand">
              {n.label}
            </Link>
          ))}
          <Link
            href="/book-a-call"
            className="ml-3 rounded-full bg-brand px-5 py-2.5 text-[15px] font-bold text-white hover:bg-brand-dark"
          >
            Book a Call
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white px-4 pb-4 md:hidden">
          {[...nav, { href: "/book-a-call", label: "Book a Call" }].map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 text-[16px] font-semibold text-charcoal"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
