'use client';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-8">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-watercolor-50 via-white to-clay-50 -z-10" />
      
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-clay-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-sage-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-block">
              <span className="text-sm font-semibold text-clay-600 bg-clay-100 px-4 py-2 rounded-full">
                ✨ Discover Beautiful Digital Art
              </span>
            </div>

            <h1 className="leading-tight">
              Whimsical Watercolor <span className="text-transparent bg-clip-text bg-gradient-to-r from-clay-500 to-sage-600">Clipart & Illustrations</span>
            </h1>

            <p className="text-lg text-watercolor-700 max-w-lg leading-relaxed">
              Explore over 180+ stunning <strong>cat clipart designs</strong> and 1,600+ watercolor artworks. Perfect for designers, crafters, scrapbookers, and creative souls seeking high-quality digital art.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#cat-clipart" className="btn btn-primary">
                Explore Cat Clipart
              </a>
              <a 
                href="https://www.etsy.com/shop/suzyflowart" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Shop on Etsy →
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-watercolor-200">
              <div>
                <div className="text-2xl font-bold text-clay-600">1,600+</div>
                <p className="text-sm text-watercolor-600">Unique Designs</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-sage-600">180+</div>
                <p className="text-sm text-watercolor-600">Cat Collections</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-watercolor-700">⭐⭐⭐⭐⭐</div>
                <p className="text-sm text-watercolor-600">5-Star Rated</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 lg:h-full min-h-96 flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Hero Image Grid */}
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-4 p-4">
                {/* Placeholder cards for cat clipart showcase */}
                <div className="bg-gradient-to-br from-clay-100 to-clay-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 flex items-center justify-center text-4xl overflow-hidden group">
                  <div className="text-center">
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">🐱</div>
                    <p className="text-sm font-semibold text-clay-700">Quirky Cats</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-sage-100 to-sage-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 flex items-center justify-center text-4xl overflow-hidden group">
                  <div className="text-center">
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">🌸</div>
                    <p className="text-sm font-semibold text-sage-700">Floral Art</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-watercolor-100 to-watercolor-200 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 flex items-center justify-center text-4xl overflow-hidden group">
                  <div className="text-center">
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">✨</div>
                    <p className="text-sm font-semibold text-watercolor-700">Whimsical</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-clay-100 to-sage-100 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:scale-105 flex items-center justify-center text-4xl overflow-hidden group">
                  <div className="text-center">
                    <div className="text-6xl mb-2 group-hover:scale-110 transition-transform">🎨</div>
                    <p className="text-sm font-semibold text-watercolor-800">Seasonal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
