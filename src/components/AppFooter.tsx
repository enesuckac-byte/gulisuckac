import Link from "next/link";

const columns = [
  {
    title: "Müşteri",
    links: [
      { href: "/kargo-ve-teslimat", label: "Kargo & Teslimat" },
      { href: "/iade-degisim", label: "İade & Değişim" },
      { href: "/sikca-sorulanlar", label: "Sıkça Sorulanlar" },
      { href: "/iletisim", label: "İletişim" },
    ],
  },
  {
    title: "Kurumsal",
    links: [
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/gizlilik", label: "Gizlilik" },
      { href: "/mesafeli-satis", label: "Mesafeli Satış" },
      { href: "/kvkk", label: "KVKK" },
    ],
  },
  {
    title: "Kategoriler",
    links: [
      { href: "/kategori/elbiseler", label: "Elbiseler" },
      { href: "/kategori/ust-giyim", label: "Üst Giyim" },
      { href: "/kategori/alt-giyim", label: "Alt Giyim" },
      { href: "/kategori/dis-giyim", label: "Dış Giyim" },
    ],
  },
];

export default function AppFooter() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
              G
            </span>
            <div>
              <div className="text-sm font-semibold tracking-wide">GULISUCKAC</div>
              <div className="text-sm text-black/60">Premium kadın giyim</div>
            </div>
          </div>

          <p className="mt-4 max-w-sm text-sm leading-6 text-black/60">
            Yeni sezondan seçkiler, güçlü silüetler ve zamansız parçalar.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <Link
              href="/instagram"
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/70 transition hover:border-black/20 hover:text-black"
            >
              Instagram
            </Link>
            <Link
              href="/whatsapp"
              className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/70 transition hover:border-black/20 hover:text-black"
            >
              WhatsApp
            </Link>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <div className="text-sm font-semibold">{col.title}</div>
            <div className="mt-4 flex flex-col gap-3">
              {col.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-sm text-black/60 transition hover:text-black"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-black/60 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} GULISUCKAC. Tüm hakları saklıdır.</div>
          <div>TR • TRY</div>
        </div>
      </div>
    </footer>
  );
}
