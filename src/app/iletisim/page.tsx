export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">İletişim</h1>
      <p className="mt-2 text-sm text-black/60">
        Demo sayfa. İletişim bilgilerini sonra ekleyeceğiz.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-2">
        <div className="rounded-2xl border border-black/10 p-5">
          <div className="text-sm font-semibold">WhatsApp</div>
          <div className="mt-2 text-sm text-black/60">+90 (5xx) xxx xx xx</div>
        </div>
        <div className="rounded-2xl border border-black/10 p-5">
          <div className="text-sm font-semibold">E-posta</div>
          <div className="mt-2 text-sm text-black/60">destek@gulisuckac.com</div>
        </div>
      </div>
    </div>
  );
}
