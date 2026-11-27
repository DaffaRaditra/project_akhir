// app/layout.tsx
// Root Layout sederhana untuk Cyprus Store
// Mengimpor globals.css dan Header dari ../component/header

import type { Metadata } from 'next';
import './globals.css';
import Header from '../component/header';

export const metadata: Metadata = {
  title: 'Cyprus Store - Marketplace Akun Mobile Legends',
  description: 'Jual beli akun Mobile Legends terpercaya, amanah, dan bergaransi anti hackback.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-900 text-slate-100 min-h-screen flex flex-col font-sans">
        <Header />


        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
          {children}
        </main>


        <footer className="border-t border-slate-800 bg-slate-900 py-6 text-center text-xs text-slate-500">
          <div className="max-w-6xl mx-auto px-4">
            <p className="font-semibold text-slate-400">
              Cyprus Store
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
