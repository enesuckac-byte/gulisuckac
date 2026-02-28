import Link from "next/link";
import { products } from "@/lib/catalog";

export default function ProductIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Ürün</h1>
      <p className="mt-2 text-sm text-black/60">
        Demo yönlendirme sayfası.
      </p>

      <div className="mt-8">
        <Link
          href={`/urun/${products[0]?.slug ?? "saten-elbise"}`}
          className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
        >
          Örnek ürüne git
        </Link>
      </div>
    </div>
  );
}
