import Link from "next/link";
import { categories } from "@/lib/catalog";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Kategoriler</h1>
          <p className="mt-2 text-sm leading-6 text-black/60">
            Sezon seçkilerini kategorilere göre keşfet.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/kategori/${c.slug}`}
            className="group rounded-3xl border border-black/10 bg-white p-6 transition hover:border-black/20"
          >
            <div className="text-sm text-black/60">Koleksiyon</div>
            <div className="mt-2 text-xl font-semibold tracking-tight">
              {c.title}
            </div>
            <div className="mt-2 text-sm leading-6 text-black/60">
              {c.description}
            </div>
            <div className="mt-8 h-24 rounded-2xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white" />
            <div className="mt-4 text-sm font-semibold">Keşfet →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
