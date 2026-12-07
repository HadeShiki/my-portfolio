import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en">
      <body className="bg-black text-neutral-100 antialiased selection:bg-neutral-800">
        {children}
      </body>
    </html>
  );
}