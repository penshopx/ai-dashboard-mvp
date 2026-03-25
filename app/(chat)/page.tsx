const featuredMenu = [
  {
    name: 'Nasi Goreng Kampung',
    description: 'Nasi goreng gurih dengan bumbu tradisional, telur, dan ayam suwir.',
    price: 'Rp28.000',
  },
  {
    name: 'Ayam Bakar Madu',
    description: 'Ayam bakar juicy dengan baluran madu, sambal, dan lalapan segar.',
    price: 'Rp35.000',
  },
  {
    name: 'Soto Ayam Uthi',
    description: 'Kuah hangat rempah pilihan dengan ayam empuk dan taburan bawang.',
    price: 'Rp24.000',
  },
  {
    name: 'Es Teh Lemon',
    description: 'Minuman segar dengan perpaduan teh pilihan dan lemon asli.',
    price: 'Rp12.000',
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <p className="text-lg font-bold tracking-wide">DAPUR UTHI</p>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a className="transition hover:text-amber-600" href="#menu">
              Menu
            </a>
            <a className="transition hover:text-amber-600" href="#tentang">
              Tentang
            </a>
            <a className="transition hover:text-amber-600" href="#kontak">
              Kontak
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
        <div className="space-y-6">
          <p className="inline-block rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700">
            Rasa Rumahan, Kualitas Istimewa
          </p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
            Selamat Datang di <span className="text-amber-600">DAPUR UTHI</span>
          </h1>
          <p className="max-w-xl text-base text-neutral-600 md:text-lg">
            Nikmati hidangan nusantara yang dimasak dengan resep keluarga, bahan segar, dan sentuhan cinta di setiap sajian.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              Lihat Menu
            </a>
            <a
              href="#kontak"
              className="rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold transition hover:border-amber-600 hover:text-amber-700"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-100 via-orange-50 to-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">Spesial Hari Ini</p>
          <h2 className="mt-3 text-2xl font-bold">Paket Hemat Keluarga</h2>
          <p className="mt-3 text-neutral-700">
            2 Ayam Bakar Madu + 2 Nasi + 2 Es Teh Lemon.
          </p>
          <p className="mt-6 text-3xl font-extrabold text-amber-700">Rp79.000</p>
          <p className="mt-2 text-sm text-neutral-500">*Promo terbatas selama persediaan masih ada.</p>
        </div>
      </section>

      <section id="menu" className="mx-auto w-full max-w-6xl px-6 py-6 md:py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Menu Unggulan</p>
            <h2 className="mt-2 text-3xl font-bold">Favorit Pelanggan DAPUR UTHI</h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featuredMenu.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-sm font-bold text-amber-700">{item.price}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="tentang" className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="rounded-3xl border border-neutral-200 bg-white p-8 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Tentang Kami</p>
          <h2 className="mt-3 text-3xl font-bold">Cerita di Balik DAPUR UTHI</h2>
          <p className="mt-4 max-w-3xl text-neutral-700">
            DAPUR UTHI hadir untuk menghadirkan rasa masakan rumahan yang hangat dan autentik.
            Setiap menu dibuat dari bahan berkualitas, diracik dengan resep turun-temurun,
            dan disajikan dengan pelayanan terbaik untuk Anda dan keluarga.
          </p>
        </div>
      </section>

      <section id="kontak" className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="rounded-3xl bg-neutral-900 p-8 text-white md:flex md:items-center md:justify-between md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-300">Pesan Sekarang</p>
            <h2 className="mt-2 text-3xl font-bold">Siap menikmati hidangan DAPUR UTHI?</h2>
            <p className="mt-3 text-neutral-300">Hubungi kami: 0812-3456-7890 • dapuruthi@email.com</p>
          </div>
          <a
            href="mailto:dapuruthi@email.com"
            className="mt-6 inline-flex rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-amber-400 md:mt-0"
          >
            Hubungi DAPUR UTHI
          </a>
        </div>
      </section>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} DAPUR UTHI. All rights reserved.</p>
          <p>Masakan Nusantara • Hangat • Berkualitas</p>
        </div>
      </footer>
    </main>
  );
}
