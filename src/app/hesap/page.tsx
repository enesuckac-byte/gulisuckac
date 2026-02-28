import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Hesabım</h1>
      <p className="mt-2 text-sm text-black/60">
        Şimdilik demo. Üyelik ve sipariş takibini sonra bağlayacağız.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-black/10 bg-white p-6 md:grid-cols-2">
        <div className="rounded-2xl border border-black/10 p-5">
          <div className="text-sm font-semibold">Giriş</div>
          <div className="mt-2 text-sm text-black/60">E-posta ile giriş</div>
          <button
            type="button"
            className="mt-6 h-12 w-full rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-black/90"
          >
            Giriş yap
          </button>
        </div>
        <div className="rounded-2xl border border-black/10 p-5">
          <div className="text-sm font-semibold">Üyelik</div>
          <div className="mt-2 text-sm text-black/60">Yeni hesap oluştur</div>
          <button
            type="button"
            className="mt-6 h-12 w-full rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-black transition hover:bg-black/5"
          >
            Üye ol
          </button>
        </div>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold">
          Anasayfaya dön →
        </Link>
      </div>
    </div>
  );
}
