import Image from "next/image";
import Link from "next/link";
import { formatTry, getBestSellers } from "@/lib/catalog";

export default function BestSellersPage() {
  const items = getBestSellers();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Çok Satanlar</h1>
        <p className="mt-2 text-sm leading-6 text-black/60">
          En çok tercih edilen ürünler.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((p) => (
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
              <div className="mt-1 text-sm text-black/60">
                {formatTry(p.priceTry)}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold">
          Anasayfaya dön →
        </Link>
      </div>
    </div>
  );
}
