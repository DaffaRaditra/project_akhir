'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Katalog', href: '/' },
    { name: 'Titip Jual', href: '/jual' },
    { name: 'Testimoni', href: '/testimoni' },
  ];

  return (
    <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2">
          <div className="bg-cyan-600 text-white font-extrabold px-2.5 py-1 rounded-md text-sm">
            CS
          </div>
          <div className="font-extrabold text-white text-lg tracking-wide">
            CYPRUS <div className="text-cyan-400 inline">STORE</div>
          </div>
        </Link>


        <nav className="flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-900 text-cyan-400 font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
      </header>
  );
}
