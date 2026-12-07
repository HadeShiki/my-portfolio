import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const displayFont = localFont({
  src: '../../public/fonts/oxanium/oxanium-latin.woff2',
  variable: '--font-oxanium',
  display: 'swap',
  weight: '200 800',
});

const bodyFont = localFont({
  src: '../../public/fonts/manrope/manrope-latin.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
});

export const metadata: Metadata = {
  title: 'Hoshi | Portfolio',
  description: 'Software Engineer | C++ Developer',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}