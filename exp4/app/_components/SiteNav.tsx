"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/15 bg-[#14332b] text-stone-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e89874]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#c86d44] font-mono text-xs text-white">
            B
          </span>
          <span>Bluepeak Studio</span>
        </Link>

        <nav aria-label="Bluepeak Studio navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e89874] ${
                isActive(item.href)
                  ? "bg-white/15 text-white"
                  : "text-stone-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-3 rounded-lg bg-[#c86d44] px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-[#b55c35] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start a project
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg p-1.5 text-stone-200 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e89874] md:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-white/10 bg-[#102922] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-white/15 text-white"
                    : "text-stone-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
