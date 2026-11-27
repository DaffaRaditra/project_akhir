'use client';

import { useState } from 'react';

interface FormJual {
  nickname: string;
  idServer: string;
  rank: string;
  heroCount: string;
  skinCount: string;
  winrate: string;
  harga: string;
  statusData: string;
  skinHighlight: string;
  catatan: string;
}

export default function JualPage() {

  const [formData, setFormData] = useState<FormJual>({
    nickname: '',
    idServer: '',
    rank: 'Mythic',
    heroCount: '',
    skinCount: '',
    winrate: '',
    harga: '',
    statusData: 'Moonton Sepaket (All Unbind)',
    skinHighlight: '',
    catatan: '',
  });

  const [pesanError, setPesanError] = useState<string>('');


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.nickname || !formData.idServer || !formData.harga || !formData.skinHighlight) {
      setPesanError('Mohon isi kolom wajib: Nickname, ID Server, Harga, dan Skin Highlight.');
      return;
    }

    setPesanError('');

    const pesan =
      `Halo Admin Cyprus Store, saya ingin titip jual akun MLBB:\n\n` +
      `- Nickname: ${formData.nickname}\n` +
      `- ID (Server): ${formData.idServer}\n` +
      `- Rank: ${formData.rank}\n` +
      `- Hero / Skin: ${formData.heroCount || '-'} Hero / ${formData.skinCount || '-'} Skin\n` +
      `- Winrate: ${formData.winrate || '-'}\n` +
      `- Status Bind: ${formData.statusData}\n` +
      `- Highlight Skin: ${formData.skinHighlight}\n` +
      `- Harga Jual: Rp ${Number(formData.harga).toLocaleString('id-ID')}\n` +
      (formData.catatan ? `- Catatan: ${formData.catatan}\n` : '') +
      `\nSaya siap verifikasi akun. Terima kasih!`;

    window.open(`https://wa.me/6281333748570?text=${encodeURIComponent(pesan)}`, '_blank');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
          Form Titip Jual Akun MLBB
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Titipkan akun Mobile Legends Anda di Cyprus Store. Aman, cepat laku, dan dana langsung ditransfer ke rekening Anda setelah akun terjual.
        </p>
      </div>


      <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 text-xs text-slate-300 space-y-1.5">
        <p className="font-bold text-amber-400">Ketentuan Titip Jual:</p>
        <p>1. Akun wajib milik pribadi (bukan akun curian / phising).</p>
        <p>2. Akun berstatus Moonton Sepaket (All Unbind) dan siap ganti email.</p>
        <p>3. Fee admin titip jual sangat terjangkau dipotong saat akun berhasil laku.</p>
      </div>


      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 border border-slate-700 rounded-xl p-5 sm:p-6 space-y-4"
      >
        {pesanError && (
          <div className="bg-rose-900/40 border border-rose-700 text-rose-300 text-xs p-3 rounded-lg">
            {pesanError}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Nickname Akun *
            </label>
            <input
              type="text"
              name="nickname"
              value={formData.nickname}
              onChange={handleChange}
              placeholder="Contoh: Lemon Jr"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              ID & Server *
            </label>
            <input
              type="text"
              name="idServer"
              value={formData.idServer}
              onChange={handleChange}
              placeholder="Contoh: 12345678 (2104)"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Rank Akun
            </label>
            <select
              name="rank"
              value={formData.rank}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Mythical Immortal">Mythical Immortal (100★+)</option>
              <option value="Mythical Glory">Mythical Glory (50★+)</option>
              <option value="Mythic Honor">Mythic Honor (25★+)</option>
              <option value="Mythic">Mythic</option>
              <option value="Legend">Legend</option>
              <option value="Epic">Epic</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Status Data
            </label>
            <select
              name="statusData"
              value={formData.statusData}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="Moonton Sepaket (All Unbind)">Moonton Sepaket (All Unbind)</option>
              <option value="Moonton Siap Ganti Email">Moonton Siap Ganti Email</option>
              <option value="Minus GP (Proses Lepas)">Minus Lengket (Bisa Lepas)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Total Hero
            </label>
            <input
              type="number"
              name="heroCount"
              value={formData.heroCount}
              onChange={handleChange}
              placeholder="120"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Total Skin
            </label>
            <input
              type="number"
              name="skinCount"
              value={formData.skinCount}
              onChange={handleChange}
              placeholder="250"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Winrate (%)
            </label>
            <input
              type="text"
              name="winrate"
              value={formData.winrate}
              onChange={handleChange}
              placeholder="65.4%"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Target Harga Bersih (Rp) *
          </label>
          <input
            type="number"
            name="harga"
            value={formData.harga}
            onChange={handleChange}
            placeholder="Contoh: 1250000"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Skin Highlight / Koleksi Utama *
          </label>
          <textarea
            name="skinHighlight"
            rows={3}
            value={formData.skinHighlight}
            onChange={handleChange}
            placeholder="Contoh: Skin Legend Granger, Collector Chou, 3 KOF, 2 Aspirants, Dll"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Catatan Tambahan (Opsional)
          </label>
          <input
            type="text"
            name="catatan"
            value={formData.catatan}
            onChange={handleChange}
            placeholder="Contoh: Efek recall tas tas, emblem max"
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2.5 rounded-lg text-sm transition cursor-pointer"
        >
          Kirim Data ke WhatsApp Admin
        </button>
      </form>
    </div>
  );
}
