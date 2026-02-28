"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { shopierStoreUrl } from "@/lib/catalog";

const nav = [
  { href: "/yeni-gelenler", label: "Yeni Gelenler" },
  { href: "/kategori/elbiseler", label: "Elbiseler" },
  { href: "/kategori/ust-giyim", label: "Üst Giyim" },
  { href: "/kategori/alt-giyim", label: "Alt Giyim" },
  { href: "/kategori/dis-giyim", label: "Dış Giyim" },
  { href: "/indirim", label: "İndirim" },
];

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm transition hover:border-black/20 hover:bg-black/5">
      {children}
    </span>
  );
}

export default function AppHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileClosing, setMobileClosing] = useState(false);

  const closeMobile = () => {
    if (!mobileOpen || mobileClosing) return;
    setMobileClosing(true);
    window.setTimeout(() => {
      setMobileOpen(false);
      setMobileClosing(false);
    }, 180);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, mobileClosing]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <button
          type="button"
          aria-label="Menü"
          onClick={() => setMobileOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm transition hover:border-black/20 hover:bg-black/5 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </button>

        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white">
            G
          </span>
          <span className="text-sm font-semibold tracking-wide">GULISUCKAC</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-black/70 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/arama" aria-label="Ara">
            <Icon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Icon>
          </Link>
          <Link
            href={shopierStoreUrl}
            aria-label="Mağaza (Shopier)"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block"
          >
            <Icon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 9h18" />
                <path d="M5 9l1 12h12l1-12" />
                <path d="M9 9a3 3 0 0 1 6 0" />
              </svg>
            </Icon>
          </Link>
          <Link href="/hesap" aria-label="Hesabım">
            <Icon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21a8 8 0 0 0-16 0" />
                <path d="M12 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
              </svg>
            </Icon>
          </Link>
          <Link
            href={shopierStoreUrl}
            aria-label="Sepet (Shopier)"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 7h12l-1.5 14h-9L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
            </Icon>
          </Link>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={closeMobile}
            className={`fixed inset-0 z-50 bg-black/30 transition-opacity duration-200 ${
              mobileClosing ? "opacity-0" : "opacity-100"
            }`}
          />
          <div
            className={`fixed left-0 top-0 z-50 h-dvh w-[86%] max-w-sm overflow-auto bg-white shadow-2xl transition-transform duration-200 ease-out ${
              mobileClosing ? "-translate-x-full" : "translate-x-0"
            }`}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
              <div className="text-sm font-semibold tracking-wide">MENÜ</div>
              <button
                type="button"
                aria-label="Kapat"
                onClick={closeMobile}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-4 py-4">
              <div className="grid gap-2">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className="flex h-12 items-center justify-between rounded-2xl border border-black/10 bg-white px-4 text-sm font-semibold text-black"
                  >
                    <span>{item.label}</span>
                    <span className="text-black/40">→</span>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid gap-2">
                <Link
                  href="/arama"
                  onClick={closeMobile}
                  className="flex h-12 items-center justify-between rounded-2xl border border-black/10 bg-white px-4 text-sm text-black/70"
                >
                  <span>Ara</span>
                  <span>⌕</span>
                </Link>
                <Link
                  href="/hesap"
                  onClick={closeMobile}
                  className="flex h-12 items-center justify-between rounded-2xl border border-black/10 bg-white px-4 text-sm text-black/70"
                >
                  <span>Hesabım</span>
                  <span>👤</span>
                </Link>
                <a
                  href={shopierStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-between rounded-2xl border border-black/10 bg-white px-4 text-sm text-black/70"
                >
                  <span>Shopier Mağaza</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
