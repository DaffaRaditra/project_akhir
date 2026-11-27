interface TestimoniItem {
  id: number;
  nama: string;
  akun: string;
  rating: number;
  komentar: string;
  tanggal: string;
}

export default function TestimoniPage() {
  const dataTestimoni: TestimoniItem[] = [
    {
      id: 1,
      nama: 'R*** P***',
      akun: 'Mythical Immortal B 100',
      rating: 5,
      komentar:
        'Amanah banget! Dibimbing admin ganti email Moonton sampai kelar. Garansi Anti-HB nya bikin tenang beli akun jutaan.',
      tanggal: '3 hari lalu',
    },
    {
      id: 2,
      nama: 'B**** A***',
      akun: 'Mythical Glory B 78',
      rating: 5,
      komentar:
        'Proses kilat ga sampai 10 menit data sudah dikasih. Akun all unbind bersih sesuai deskripsi.',
      tanggal: '1 minggu lalu',
    },
    {
      id: 3,
      nama: 'F**** R******',
      akun: 'Mythic Honor B 32',
      rating: 5,
      komentar:
        'Harga termurah dibanding toko lain. Admin ramah dan fast respon. Recomended seller!',
      tanggal: '2 minggu lalu',
    },
    {
      id: 4,
      nama: 'K**** S****',
      akun: 'Legend 1 Lancelot Lucky Box',
      rating: 5,
      komentar:
        'Mantap poll. Transaksi beres dan trusted. Sukses terus Cyprus Store!',
      tanggal: '3 minggu lalu',
    },
    {
      id: 5,
      nama: 'D**** A****',
      akun: 'Mythic Grading',
      rating: 5,
      komentar:
        'Orderan kedua di sini dan selalu puas. Toko akun ML paling terpercaya!',
      tanggal: '1 bulan lalu',
    },
    {
      id: 6,
      nama: 'A*** H****',
      akun: 'Legend 3 Chou epic',
      rating: 4,
      komentar:
        'Murah dan cocok untuk dana pelajar',
      tanggal: '1 bulan lalu',
    },
  ];

  return (
    <div className="space-y-8 p-4 bg-slate-900 min-h-screen text-white">

      <section className="bg-slate-800 border border-slate-700 rounded-xl p-6 sm:p-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Testimoni Pembeli & Garansi Anti-HB
        </h1>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Kepuasan dan keamanan akun pembeli adalah prioritas kami di Cyprus Store.
        </p>


        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mt-6">
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg">
            <p className="text-lg font-bold text-cyan-400">1.000+</p>
            <p className="text-[11px] text-slate-400">Akun Terjual</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg">
            <p className="text-lg font-bold text-emerald-400">100%</p>
            <p className="text-[11px] text-slate-400">Anti-HB</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg">
            <p className="text-lg font-bold text-amber-400">4.8 / 5.0</p>
            <p className="text-[11px] text-slate-400">Rating</p>
          </div>
        </div>
      </section>


      <section className="space-y-4">
        <h2 className="text-lg font-bold">Ulasan Rata-rata Pembeli</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {dataTestimoni.map((item: TestimoniItem) => (
            <div
              key={item.id}
              className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-sm text-white">{item.nama}</p>
                  <p className="text-[11px] text-slate-400">{item.tanggal}</p>
                </div>


                <div className="text-amber-400 text-xs font-bold mb-2">
                  {'★'.repeat(item.rating)}
                </div>

                <div className="bg-slate-900 text-cyan-400 text-xs px-2 py-1 rounded border border-slate-700 mb-2 truncate font-medium">
                  {item.akun}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{item.komentar}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-700/60 text-[11px] text-emerald-400 font-semibold">
                ✓ Transaksi Sukses
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}