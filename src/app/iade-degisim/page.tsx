export default function ReturnExchangePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">İade & Değişim</h1>
        <p className="mt-4 text-sm leading-7 text-black/60">
          İade ve değişim koşulları sipariş ve ürün tipine göre farklılık
          gösterebilir.
        </p>
        <div className="mt-6 grid gap-4">
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Süre</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Teslimattan itibaren 14 gün içinde iade/değişim talebi
              oluşturabilirsin.
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Koşullar</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Ürün kullanılmamış, etiketleri ve orijinal ambalajı bozulmamış
              olmalıdır.
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">İletişim</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              İade/değişim için iletişim sayfasından bize ulaşabilirsin.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
