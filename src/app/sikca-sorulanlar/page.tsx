const faq = [
  {
    q: "Siparişim ne zaman kargoya verilir?",
    a: "Siparişler 1-3 iş günü içinde kargoya verilir.",
  },
  {
    q: "İade süresi kaç gün?",
    a: "Teslimattan itibaren 14 gün içinde iade/değişim talebi oluşturabilirsin.",
  },
  {
    q: "Ödeme nereden alınıyor?",
    a: "Ödemeler Shopier üzerinden güvenli şekilde alınır.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Sıkça Sorulanlar</h1>
        <div className="mt-6 grid gap-4">
          {faq.map((item) => (
            <div
              key={item.q}
              className="rounded-3xl border border-black/10 bg-white p-6"
            >
              <div className="text-sm font-semibold">{item.q}</div>
              <div className="mt-2 text-sm leading-7 text-black/60">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
