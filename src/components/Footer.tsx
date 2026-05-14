'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-watercolor-100 to-watercolor-900 text-watercolor-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎨</span>
              <span className="font-display text-lg font-bold">Watercolor Clipart</span>
            </div>
            <p className="text-watercolor-200 text-sm">
              Beautiful, handcrafted digital art for creative souls.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-watercolor-200 text-sm">
              <li>
                <a href="https://www.etsy.com/shop/suzyflowart" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Etsy Shop
                </a>
              </li>
              <li>
                <a href="#cat-clipart" className="hover:text-white transition-colors">
                  Cat Clipart
                </a>
              </li>
              <li>
                <a href="#woman-art" className="hover:text-white transition-colors">
                  Woman Art
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-watercolor-200 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="https://www.etsy.com/shop/suzyflowart/reviews" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <p className="text-watercolor-200 text-sm mb-3">
              Questions? Contact us on Etsy.
            </p>
            <a 
              href="https://www.etsy.com/shop/suzyflowart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-white text-watercolor-900 rounded-lg font-semibold text-sm hover:bg-watercolor-100 transition-colors"
            >
              Message Us
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-watercolor-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-watercolor-300 text-sm mb-4 md:mb-0">
              © {currentYear} Watercolor Clipart. All rights reserved. | Created with ❤️ by SuzyFlowArt
            </p>
            <div className="flex gap-6 text-watercolor-300 text-sm">
              <a href="https://www.etsy.com/shop/suzyflowart" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Etsy
              </a>
              <a href="https://www.instagram.com/suzyflowart" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
