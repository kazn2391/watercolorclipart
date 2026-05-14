import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Watercolor Clipart Art | High-Quality Digital Designs for Creatives',
  description: 'Discover beautiful watercolor clipart, cat illustrations, and whimsical digital art. Perfect for designers, crafters, and creative projects. Shop now on Etsy.',
  keywords: 'watercolor clipart, cat clipart, digital art, watercolor illustrations, clipart designs, creative graphics, printable art',
  openGraph: {
    title: 'Watercolor Clipart Art | High-Quality Digital Designs',
    description: 'Explore stunning watercolor clipart collections featuring cats, women art, quirky animals, and seasonal designs.',
    type: 'website',
    url: 'https://watercolorclipart.org',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Watercolor Clipart Art',
    description: 'Beautiful watercolor digital clipart for every creative project',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f5ede5" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%23f19873'>🎨</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
