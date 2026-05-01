
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export const metadata: Metadata = {
  title: 'DevNest | Boutique Software Craftsmanship',
  description: 'DevNest builds high-performance digital ecosystems, AI-driven automation, and cloud infrastructure for forward-thinking enterprises.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-[#000000] text-white overflow-x-hidden min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 pt-24">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
