import Link from "next/link";

export default function WhatsAppPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">WhatsApp</h1>
      <p className="mt-2 text-sm text-black/60">
        Demo sayfa. Canlıya çıkınca WhatsApp linkini buradan yönlendireceğiz.
      </p>

      <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6">
        <div className="text-sm font-semibold">Hızlı iletişim</div>
        <div className="mt-2 text-sm text-black/60">+90 (5xx) xxx xx xx</div>
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white"
        >
          WhatsApp'a git
        </a>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold">
          Anasayfaya dön →
        </Link>
      </div>
    </div>
  );
}
