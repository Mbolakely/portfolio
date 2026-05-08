import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import I18nProvider from '@/i18n/I18nProvider';
import './globals.scss';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Mbolatiana — Développeuse Fullstack',
  description: 'Portfolio de Mbolatiana, développeuse fullstack.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
