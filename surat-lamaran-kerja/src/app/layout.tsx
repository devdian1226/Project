import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Generator Surat Lamaran Kerja (Format A4)',
  description:
    'Alat pembuat surat lamaran kerja otomatis standar kertas A4 (Format Umum & Format Naratif) siap ekspor ke PDF.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="text-slate-800 antialiased flex flex-col min-h-screen">
        {children}
      </body>
    </html>
  );
}
