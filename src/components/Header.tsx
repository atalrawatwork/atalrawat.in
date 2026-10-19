"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<boolean>(false);
  const isActive = (href: string): boolean => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="container-x flex min-h-[72px] items-center justify-between gap-6">
        <Link href="/" className="text-2xl font-extrabold text-gray-900" aria-label="Atal Rawat home">
          AtalRawat<span className="text-primary">.in</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`py-2 text-[15px] font-semibold transition-colors ${
                isActive(n.href) ? "text-primary" : "text-gray-600 hover:text-primary"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-gray-300 text-gray-900 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobile navigation" className="border-t border-gray-200 bg-white md:hidden">
          <div className="container-x flex flex-col py-2">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-2 py-3 font-semibold ${isActive(n.href) ? "text-primary" : "text-gray-700"}`}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
