"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";

type ProductDetailsClientProps = {
  title: string;
  price: string;
  imageSrc?: string;
  shopierUrl?: string;
  categorySlug: string;
  categoryLabel: string;
};

const sizes = ["XS", "S", "M", "L", "XL"];
const colors = [
  { id: "siyah", label: "Siyah", className: "bg-black" },
  { id: "ekru", label: "Ekru", className: "bg-zinc-100" },
  { id: "vizon", label: "Vizon", className: "bg-[#CBBBA0]" },
];

function AccordionItem({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-black/10 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
      >
        <span className="text-sm font-semibold">{title}</span>
        <span className="text-black/50">{open ? "−" : "+"}</span>
      </button>
      {open ? (
        <div className="px-4 pb-4 text-sm leading-6 text-black/60">{children}</div>
      ) : null}
    </div>
  );
}

export default function ProductDetailsClient(props: ProductDetailsClientProps) {
  const [size, setSize] = useState<string>("M");
  const [color, setColor] = useState<string>(colors[0]!.id);

  const buyUrl = useMemo(() => props.shopierUrl, [props.shopierUrl]);

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white">
        {props.imageSrc ? (
          <Image
            src={props.imageSrc}
            alt={props.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        ) : null}

        <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
          Premium
        </div>
      </div>

      <div>
        <div className="text-sm text-black/60">Ürün</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{props.title}</h1>
        <div className="mt-3 text-xl font-semibold">{props.price}</div>

        <div className="mt-8">
          <div className="text-sm font-semibold">Beden</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => {
              const active = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={
                    "h-10 rounded-full px-4 text-sm transition border " +
                    (active
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-white text-black hover:bg-black/5")
                  }
                  aria-pressed={active}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <div className="text-sm font-semibold">Renk</div>
          <div className="mt-3 flex flex-wrap gap-3">
            {colors.map((c) => {
              const active = c.id === color;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColor(c.id)}
                  className={
                    "inline-flex items-center gap-3 rounded-full border px-3 py-2 text-sm transition " +
                    (active
                      ? "border-black"
                      : "border-black/15 hover:border-black/25")
                  }
                  aria-pressed={active}
                >
                  <span
                    className={
                      "h-5 w-5 rounded-full border border-black/10 " + c.className
                    }
                  />
                  <span className="text-black/70">{c.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
          >
            Shopier'de satın al
          </a>
          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-black transition hover:bg-black/5"
          >
            Mağazayı görüntüle
          </a>
        </div>

        <div className="mt-10 grid gap-3">
          <AccordionItem title="Kargo & Teslimat">
            1-3 iş günü içinde kargoya verilir. Siparişlerin özenle paketlenir.
          </AccordionItem>
          <AccordionItem title="İade & Değişim">
            Ürünü teslim aldıktan sonra 14 gün içinde iade/değişim talebi
            oluşturabilirsin.
          </AccordionItem>
          <AccordionItem title="Ürün Detayı">
            Kumaş: Premium karışım. Kalıp: Modern fit. Seçtiğin beden: {size}, renk:
            {" "}
            {colors.find((x) => x.id === color)?.label}.
          </AccordionItem>
        </div>

        <div className="mt-10">
          <Link
            href={`/kategori/${props.categorySlug}`}
            className="text-sm font-semibold"
          >
            {props.categoryLabel} koleksiyonuna dön →
          </Link>
        </div>

        <div className="h-28 md:hidden" />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/85 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 pb-[calc(env(safe-area-inset-bottom,0px)+12px)]">
          <div>
            <div className="text-xs text-black/60">Seçim</div>
            <div className="text-sm font-semibold">{size} • {colors.find((x) => x.id === color)?.label}</div>
          </div>
          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-full bg-black px-5 text-sm font-semibold text-white"
          >
            Satın al
          </a>
        </div>
      </div>
    </div>
  );
}
