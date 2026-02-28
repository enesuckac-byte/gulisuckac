import { categories, formatTry, getBestSellers, getNewArrivals } from "@/lib/catalog";
import Image from "next/image";

export default function Home() {
  const bestSellers = getBestSellers().slice(0, 4);
  const newArrivals = getNewArrivals().slice(0, 4);

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-black/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.06),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(0,0,0,0.05),transparent_55%),radial-gradient(circle_at_50%_80%,rgba(0,0,0,0.04),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 text-sm text-black/70">
              Yeni sezon • Premium kadın giyim
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-black md:text-6xl">
              Zamansız parçalar.
              <br />
              Güçlü silüetler.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-black/65">
              GULISUCKAC seçkisi; şehirli stil, kaliteli kumaşlar ve gün boyu konfor
              için tasarlandı.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/yeni-gelenler"
                className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
              >
                Yeni Gelenleri Keşfet
              </a>
              <a
                href="/kategori/elbiseler"
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-black transition hover:bg-black/5"
              >
                Elbise Koleksiyonu
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-black/10 pt-8 text-sm">
              <div>
                <div className="font-semibold">Hızlı kargo</div>
                <div className="mt-1 text-black/60">Özenli paketleme</div>
              </div>
              <div>
                <div className="font-semibold">Kolay iade</div>
                <div className="mt-1 text-black/60">14 gün içinde</div>
              </div>
              <div>
                <div className="font-semibold">Güvenli ödeme</div>
                <div className="mt-1 text-black/60">3D Secure</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-zinc-100 to-zinc-50 shadow-sm">
              <Image
                src="/hero/hero-1.svg"
                alt="GULISUCKAC yeni sezon"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="flex h-full w-full items-end p-8">
                <div className="w-full rounded-2xl border border-black/10 bg-white/70 p-5 backdrop-blur">
                  <div className="text-sm font-semibold">Öne çıkan</div>
                  <div className="mt-1 text-sm text-black/60">
                    Minimal elbiseler • Dış giyim • Takım setler
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-black/60">Bu hafta</div>
                    <a
                      className="text-sm font-semibold text-black"
                      href="/yeni-gelenler"
                    >
                      İncele →
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-black/5 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-black/5 blur-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Yeni Gelenler</h2>
            <p className="mt-2 text-sm text-black/60">
              Sezona yeni eklenen parçalar.
            </p>
          </div>
          <a href="/yeni-gelenler" className="text-sm font-semibold text-black">
            Tümü →
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {newArrivals.map((p) => (
            <a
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
                </div>
              </div>

              <div className="mt-4">
                <div className="text-sm font-semibold tracking-tight">{p.title}</div>
                <div className="mt-1 text-sm text-black/60">
                  {formatTry(p.priceTry)}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Koleksiyonlar</h2>
            <p className="mt-2 text-sm text-black/60">
              Güncel kategorilerden hızlıca keşfet.
            </p>
          </div>
          <a href="/kategori" className="text-sm font-semibold text-black">
            Tümü →
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {categories.slice(0, 3).map((c, idx) => {
            const tag = idx === 0 ? "Yeni" : idx === 1 ? "Sezon" : "Trend";
            return (
              <a
                key={c.slug}
                href={`/kategori/${c.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white transition hover:border-black/20 hover:shadow-sm active:scale-[0.99]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  {c.imageSrc ? (
                    <Image
                      src={c.imageSrc}
                      alt={c.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/85 px-2 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
                    {tag}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-xl font-semibold tracking-tight text-white">
                      {c.title}
                    </div>
                    <div className="mt-2 text-sm text-white/80">
                      {c.description}
                    </div>
                    <div className="mt-4 inline-flex rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-black">
                      Keşfet →
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <section className="border-y border-black/10 bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Çok Satanlar</h2>
              <p className="mt-2 text-sm text-black/60">
                En çok tercih edilen parçalara göz at.
              </p>
            </div>
            <a href="/cok-satanlar" className="text-sm font-semibold text-black">
              Tümü →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {bestSellers.map((p) => (
              <a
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
                  <div className="text-sm font-semibold tracking-tight">
                    {p.title}
                  </div>
                  <div className="mt-1 text-sm text-black/60">{formatTry(p.priceTry)}</div>
                  <div className="mt-3 inline-flex rounded-full bg-black px-3 py-1 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                    Hızlı İncele
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-2 md:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Yeni sezon bildirimleri
            </h2>
            <p className="mt-2 text-sm leading-6 text-black/60">
              Kampanyalar ve yeni ürünler için e-posta adresini bırak.
            </p>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <input
              type="email"
              placeholder="E-posta adresin"
              className="h-12 w-full rounded-full border border-black/15 bg-white px-5 text-sm outline-none transition focus:border-black/30"
            />
            <button
              type="button"
              className="h-12 rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
            >
              Kaydol
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
