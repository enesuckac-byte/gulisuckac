import Link from "next/link";
import { formatTry, getNewArrivals } from "@/lib/catalog";

export default function NewArrivalsPage() {
  const items = getNewArrivals();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Yeni Gelenler</h1>
          <p className="mt-2 text-sm leading-6 text-black/60">
            Sezona yeni eklenen parçalar.
          </p>
        </div>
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
