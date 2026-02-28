export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Kargo & Teslimat</h1>
        <div className="mt-6 grid gap-4">
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Kargoya verme</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Siparişler 1-3 iş günü içinde kargoya verilir.
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Teslimat süresi</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Teslimat süresi lokasyona göre değişebilir. Kargo firması
              kaynaklı gecikmelerde bilgilendirme yapılır.
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Paketleme</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Ürünler özenle paketlenir ve hasarsız teslimat hedeflenir.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
