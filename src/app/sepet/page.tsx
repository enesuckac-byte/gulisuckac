import Link from "next/link";
import { formatTry, products } from "@/lib/catalog";

export default function CartPage() {
  const demo = products.slice(0, 2);
  const subtotal = demo.reduce((sum, p) => sum + p.priceTry, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Sepet</h1>
          <p className="mt-2 text-sm leading-6 text-black/60">
            Şimdilik demo sepet. Bir sonraki adımda gerçek sepet state’i ekleyeceğiz.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="rounded-3xl border border-black/10 bg-white">
            <div className="border-b border-black/10 px-6 py-4 text-sm font-semibold">
              Ürünler
            </div>
            <div className="divide-y divide-black/10">
              {demo.map((p) => (
                <div key={p.slug} className="flex items-center gap-4 px-6 py-5">
                  <div className="h-20 w-16 rounded-2xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold">{p.title}</div>
                    <div className="mt-1 text-sm text-black/60">
                      {formatTry(p.priceTry)}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-sm text-black/60 transition hover:text-black"
                  >
                    Kaldır
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Özet</div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <div className="text-black/60">Ara toplam</div>
              <div className="font-semibold">{formatTry(subtotal)}</div>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <div className="text-black/60">Kargo</div>
              <div className="font-semibold">Ücretsiz</div>
            </div>
            <div className="mt-4 border-t border-black/10 pt-4 flex items-center justify-between">
              <div className="text-sm text-black/60">Toplam</div>
              <div className="text-sm font-semibold">{formatTry(subtotal)}</div>
            </div>

            <button
              type="button"
              className="mt-6 h-12 w-full rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
            >
              Ödemeye geç
            </button>

            <div className="mt-4">
              <Link href="/" className="text-sm font-semibold">
                Alışverişe devam et →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
