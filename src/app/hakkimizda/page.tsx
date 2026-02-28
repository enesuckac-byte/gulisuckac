export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Hakkımızda</h1>
        <p className="mt-4 text-sm leading-7 text-black/60">
          GULISUCKAC; zamansız parçaları, güçlü silüetleri ve şehirli stili
          buluşturan premium kadın giyim seçkisidir.
        </p>
        <div className="mt-8 grid gap-4">
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Misyon</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Kaliteli kumaşlar ve özenli işçilikle, gün boyu konfor sunan parçalar
              tasarlamak.
            </div>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6">
            <div className="text-sm font-semibold">Vizyon</div>
            <div className="mt-2 text-sm leading-7 text-black/60">
              Modern ve minimalist çizgiyi koruyarak, her sezon daha güçlü bir
              koleksiyon sunmak.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
