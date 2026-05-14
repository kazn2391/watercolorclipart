'use client';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-watercolor-50 to-white relative">
      {/* Decorative element */}
      <div className="absolute left-0 top-20 w-72 h-72 bg-sage-200 rounded-full opacity-10 blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <h2>About Watercolor Clipart</h2>
        </div>

        <div className="card p-12 mb-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-watercolor-800 mb-6">
              Welcome to <strong>Watercolor Clipart</strong> — your creative haven for beautiful, handmade digital art. 
              We're a small team of passionate artists and illustrators dedicated to creating unique, high-quality clipart 
              that inspires and delights.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4 text-watercolor-900">Our Story</h3>
            <p className="text-watercolor-800 mb-6">
              Founded by Susan and Kursat, this creative studio blends theatrical storytelling with digital illustration. 
              What started as a passion project in 2024 has grown into a thriving collection of 1,600+ unique designs 
              loved by creators worldwide.
            </p>

            <h3 className="text-2xl font-bold mt-8 mb-4 text-watercolor-900">What Makes Us Different</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex gap-3">
                <span className="text-2xl">🎨</span>
                <span className="text-watercolor-800"><strong>Hand-Crafted Quality:</strong> Every design is created with care and attention to detail</span>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">✨</span>
                <span className="text-watercolor-800"><strong>Unique Style:</strong> Our signature watercolor aesthetic with whimsy and soul</span>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">⭐</span>
                <span className="text-watercolor-800"><strong>Star Seller:</strong> 5-star rated on Etsy with 1,000+ happy customer reviews</span>
              </li>
              <li className="flex gap-3">
                <span className="text-2xl">💫</span>
                <span className="text-watercolor-800"><strong>Instant Downloads:</strong> Buy once, use forever with commercial licenses</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold mt-8 mb-4 text-watercolor-900">Our Collections</h3>
            <p className="text-watercolor-800 mb-4">
              From whimsical <strong>cat clipart</strong> (our most popular collection with 180+ designs) to elegant woman art, 
              seasonal illustrations, and quirky characters — we have something for every creative soul.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { num: '1,600+', label: 'Designs' },
            { num: '8.3k', label: 'Etsy Sales' },
            { num: '5⭐', label: 'Rating' },
            { num: '2+ yrs', label: 'on Etsy' },
          ].map((stat, idx) => (
            <div key={idx} className="card p-6 text-center">
              <div className="text-3xl font-bold text-clay-600 mb-2">{stat.num}</div>
              <p className="text-watercolor-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-lg text-watercolor-700 mb-6">
            Ready to bring watercolor magic to your creative projects?
          </p>
          <a 
            href="https://www.etsy.com/shop/suzyflowart" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Visit Our Etsy Shop
          </a>
        </div>
      </div>
    </section>
  );
}
