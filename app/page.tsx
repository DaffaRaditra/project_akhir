
'use client';

import { useState } from 'react';
import { DATA_AKUN } from '../data/akun';

export default function HomePage() {

  const [selectedRank, setSelectedRank] = useState<string>('All');


  const filteredAkun = DATA_AKUN.filter((akun) => {
    if (selectedRank === 'All') return true;
    return akun.rank.toLowerCase().includes(selectedRank.toLowerCase());
  });

  return (
    <div className="p-4 space-y-6 bg-slate-900 min-h-screen text-white">


      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h1 className="text-2xl font-bold">Katalog Akun MLBB</h1>
        <p className="text-sm text-slate-400 mt-1">
          Jual & Beli Akun MLBB Termurah Se Indonesia
        </p>
      </div>


      <div className="flex gap-2 overflow-x-auto pb-1">
        {['All', 'Mythic', 'Legend'].map((rank) => (
          <button
            key={rank}
            type="button"
            onClick={() => setSelectedRank(rank)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              selectedRank === rank
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
            }`}
          >
            {rank === 'All' ? 'Semua Rank' : rank}
          </button>
        ))}
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAkun.map((akun) => (
          <div
            key={akun.id}
            className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden flex flex-col justify-between"
          >
            <img src={akun.image} alt={akun.id} className="w-full h-40 object-cover bg-slate-900" />
            
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-bold text-base">{akun.rank}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{akun.skinHighlight}</p>
              </div>


              <div className="bg-slate-900 p-2.5 rounded-lg text-xs space-y-1 text-slate-300">
                <p>
                  Hero: <span className="font-bold text-white">{akun.heroCount}</span> | Skin:{' '}
                  <span className="font-bold text-cyan-300">{akun.skinCount}</span>
                </p>
                <p>
                  Winrate: <span className="font-bold text-emerald-400">{akun.winrate}</span>
                </p>
              </div>


              <div className="pt-2 border-t border-slate-700 flex justify-between items-center">
                <p className="text-xs text-slate-400">Harga Net</p>
                <div className="font-bold text-amber-400 text-base">
                  Rp {akun.harga.toLocaleString('id-ID')}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}