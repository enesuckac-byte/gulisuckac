import Link from "next/link";
import { formatTry, getSaleProducts } from "@/lib/catalog";

export default function SalePage() {
  const items = getSaleProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">İndirim</h1>
        <p className="mt-2 text-sm leading-6 text-black/60">
          Seçili ürünlerde fırsatlar.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((p) => (
          <Link
            key={p.slug}
            href={`/urun/${p.slug}`}
            className="rounded-3xl border border-black/10 bg-white p-4 transition hover:border-black/20"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white" />
            <div className="mt-4">
              <div className="text-sm font-semibold tracking-tight">{p.title}</div>
              <div className="mt-1 text-sm text-black/60">
                {formatTry(p.priceTry)}
              </div>
              <div className="mt-3 inline-flex rounded-full border border-black/10 bg-white px-2 py-1 text-xs text-black/70">
                İndirimde
              </div>
            </div>
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6">
          <div className="text-sm font-semibold">Şu an indirimli ürün yok</div>
          <div className="mt-1 text-sm text-black/60">
            Çok yakında kampanyalar eklenecek.
          </div>
        </div>
      ) : null}

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold">
          Anasayfaya dön →
        </Link>
      </div>
    </div>
  );
}
