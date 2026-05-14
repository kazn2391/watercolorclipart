'use client';

export default function WomanArt() {
  const collections = [
    {
      title: 'Woman Art & Floral Illustrations',
      count: '234+',
      description: 'Elegant woman faces, fashion illustrations, and floral art',
      highlight: 'Our largest collection',
    },
    {
      title: 'Quirky & Whimsical Art',
      count: '179+',
      description: 'Playful characters and imaginative designs',
      highlight: 'Most fun collection',
    },
    {
      title: 'Junk Journal & Ephemera',
      count: '79+',
      description: 'Perfect for scrapbooking and papercraft projects',
      highlight: 'Craftspeople love this',
    },
    {
      title: 'Seasonal Collections',
      count: '243+',
      description: 'Holiday, birthday, and seasonal themed designs',
      highlight: 'Year-round inspiration',
    },
  ];

  return (
    <section id="woman-art" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2>More Collections to Explore</h2>
          <p className="text-lg text-watercolor-700 mt-4 max-w-2xl mx-auto">
            With 1,600+ total designs, there's something for every creative project. 
            Browse our diverse collections of watercolor art.
          </p>
        </div>

        {/* Collections Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {collections.map((coll, idx) => (
            <div key={idx} className="card p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-clay-600 mb-1">{coll.count}</h3>
                  <p className="text-sm text-sage-600 font-semibold">{coll.highlight}</p>
                </div>
                <div className="text-4xl">📦</div>
              </div>
              <h4 className="font-semibold text-lg mb-2">{coll.title}</h4>
              <p className="text-watercolor-600">{coll.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-clay-100 via-watercolor-100 to-sage-100 rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-clay-200 rounded-full opacity-20 blur-3xl" />
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Clipart?</h3>
            <p className="text-lg text-watercolor-700 mb-8 max-w-2xl mx-auto">
              Visit our Etsy shop to browse all 1,600+ designs. Every purchase supports independent artists 
              and creators. Plus, you get instant digital downloads!
            </p>
            <a 
              href="https://www.etsy.com/shop/suzyflowart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary inline-block"
            >
              Explore Full Shop on Etsy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
