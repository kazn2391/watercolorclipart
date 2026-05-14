'use client';

export default function CatClipart() {
  const catCollections = [
    {
      title: 'Quirky Cat Illustrations',
      description: 'Funny, colorful cats perfect for journals, stickers, and digital crafts',
      etsyLink: 'https://www.etsy.com/shop/suzyflowart?search_query=cat',
      emoji: '😸',
      color: 'from-clay-400 to-clay-600',
    },
    {
      title: 'Floral Cat Clipart',
      description: 'Elegant cats with watercolor flowers and botanical elements',
      etsyLink: 'https://www.etsy.com/shop/suzyflowart?search_query=cat%20floral',
      emoji: '🌸',
      color: 'from-sage-400 to-sage-600',
    },
    {
      title: 'Folk Art Cats',
      description: 'Bohemian and whimsical cat designs with cultural flair',
      etsyLink: 'https://www.etsy.com/shop/suzyflowart?search_query=folk%20cat',
      emoji: '🎨',
      color: 'from-watercolor-400 to-watercolor-600',
    },
    {
      title: 'Coffee Cats',
      description: 'Moody morning felines and grumpy sleepy cat artwork',
      etsyLink: 'https://www.etsy.com/shop/suzyflowart?search_query=coffee%20cat',
      emoji: '☕',
      color: 'from-clay-500 to-sage-500',
    },
  ];

  return (
    <section id="cat-clipart" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-watercolor-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-clay-100 rounded-full opacity-20 blur-3xl -mr-48 -mt-48" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="inline-block">🐱 Cat Clipart Collections</h2>
          <p className="text-lg text-watercolor-700 mt-4 max-w-2xl mx-auto">
            Our most popular collection! Over 180+ unique cat designs in various styles. 
            From quirky to elegant, find the perfect feline artwork for your project.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {catCollections.map((collection, idx) => (
            <a
              key={idx}
              href={collection.etsyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group card card-hover h-full"
            >
              <div className={`bg-gradient-to-br ${collection.color} h-32 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform`}>
                {collection.emoji}
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-clay-600 transition-colors">
                  {collection.title}
                </h3>
                <p className="text-sm text-watercolor-600 mb-4">
                  {collection.description}
                </p>
                <span className="inline-block text-clay-600 font-semibold group-hover:translate-x-2 transition-transform">
                  View on Etsy →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Featured Embed Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-watercolor-100">
          <h3 className="text-2xl font-bold mb-4">Featured: 15 Colorful Quirky Cat Set</h3>
          <p className="text-watercolor-700 mb-6">
            One of our bestsellers! A collection of 15 funny, colorful cats perfect for t-shirt designs, 
            digital planners, and craft projects. Each design is hand-illustrated in our signature watercolor style.
          </p>
          <a 
            href="https://www.etsy.com/listing/4439939742/15-colorful-quirky-cat-jpg-set-funny" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View This Collection
          </a>
        </div>
      </div>
    </section>
  );
}
