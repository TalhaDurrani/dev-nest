
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Xtract AI - Intelligent Automation',
  description: 'Custom AI and automation infrastructure for modern enterprise.',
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
      <body className="font-body bg-[#010a23] text-white overflow-x-hidden">{children}</body>
    </html>
  );
}
