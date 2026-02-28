import Link from "next/link";
import Image from "next/image";
import ProductDetailsClient from "@/components/ProductDetailsClient";
import { formatTry, getCategory, getProduct, products } from "@/lib/catalog";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);

  if (!p) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Ürün bulunamadı</h1>
        <p className="mt-2 text-sm text-black/60">Bu sayfa mevcut değil.</p>
        <div className="mt-6">
          <Link href="/" className="text-sm font-semibold">
            Anasayfaya dön →
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((x) => x.category === p.category && x.slug !== p.slug)
    .slice(0, 4);

  const category = getCategory(p.category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <ProductDetailsClient
        title={p.title}
        price={formatTry(p.priceTry)}
        imageSrc={p.imageSrc}
        shopierUrl={p.shopierUrl}
        categorySlug={p.category}
        categoryLabel={category?.title ?? "Kategori"}
      />

      {related.length ? (
        <div className="mt-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Benzer ürünler</h2>
              <p className="mt-1 text-sm text-black/60">Aynı koleksiyondan seçkiler.</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((x) => (
              <Link
                key={x.slug}
                href={`/urun/${x.slug}`}
                className="group rounded-3xl border border-black/10 bg-white p-4 transition hover:border-black/20 hover:shadow-sm active:scale-[0.99]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br from-zinc-100 to-white">
                  {x.imageSrc ? (
                    <Image
                      src={x.imageSrc}
                      alt={x.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : null}

                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    {x.isNew ? (
                      <span className="rounded-full bg-white/85 px-2 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
                        Yeni
                      </span>
                    ) : null}
                    {x.isSale ? (
                      <span className="rounded-full bg-white/85 px-2 py-1 text-xs font-semibold text-black backdrop-blur border border-black/10">
                        İndirim
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold tracking-tight">{x.title}</div>
                  <div className="mt-1 text-sm text-black/60">
                    {formatTry(x.priceTry)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
