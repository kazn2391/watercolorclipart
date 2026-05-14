import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import CatClipart from '@/components/CatClipart';
import WomanArt from '@/components/WomanArt';
import About from '@/components/About';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Watercolor Clipart - Cat Art & Digital Designs | SuzyFlowArt',
  description: 'Discover 1,600+ high-quality watercolor clipart designs. 180+ cat illustrations, woman art, seasonal collections & more. Perfect for crafters, designers & creative projects.',
  keywords: 'watercolor clipart, cat clipart, digital art, watercolor illustrations, creative graphics, printable designs, etsy shop',
  openGraph: {
    title: 'Watercolor Clipart Art',
    description: 'Beautiful handcrafted digital art designs for creative projects',
    type: 'website',
    url: 'https://watercolorclipart.org',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <CatClipart />
      <WomanArt />
      <About />
      <Footer />
    </main>
  );
}
