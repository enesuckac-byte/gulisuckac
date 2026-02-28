"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatTry, products } from "@/lib/catalog";

export default function SearchPage() {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLocaleLowerCase("tr-TR");
    if (!query) return products;
    return products.filter((p) => p.title.toLocaleLowerCase("tr-TR").includes(query));
  }, [q]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Arama</h1>
      <p className="mt-2 text-sm text-black/60">Ürün adında arama yap.</p>

      <div className="mt-8 rounded-3xl border border-black/10 bg-white p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Örn: elbise, blazer..."
            className="h-12 w-full rounded-full border border-black/15 bg-white px-5 text-sm outline-none transition focus:border-black/30"
          />
        </div>

        <div className="mt-4 text-sm text-black/60">
          {q.trim() ? (
            <span>{results.length} sonuç</span>
          ) : (
            <span>Tüm ürünler</span>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {results.map((p) => (
          <Link
            key={p.slug}
            href={`/urun/${p.slug}`}
            className="group rounded-3xl border border-black/10 bg-white p-4 transition hover:border-black/20 hover:shadow-sm active:scale-[0.99]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white">
              {p.imageSrc ? (
                <Image
                  src={p.imageSrc}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : null}

              <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                {p.isNew ? (
                  <span className="rounded-full bg-white/85 px-2 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
                    Yeni
                  </span>
                ) : null}
                {p.isSale ? (
                  <span className="rounded-full bg-white/85 px-2 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
                    İndirim
                  </span>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-sm font-semibold tracking-tight">{p.title}</div>
              <div className="mt-1 text-sm text-black/60">{formatTry(p.priceTry)}</div>
            </div>
          </Link>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6">
          <div className="text-sm font-semibold">Sonuç bulunamadı</div>
          <div className="mt-1 text-sm text-black/60">
            Daha farklı bir arama deneyebilirsin.
          </div>
        </div>
      ) : null}
    </div>
  );
}
