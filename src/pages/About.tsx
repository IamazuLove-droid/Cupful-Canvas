function About() {
  return (
    <div className="bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/31956081/pexels-photo-31956081.jpeg?auto=compress&cs=tinysrgb&h=350')`
          }}
        ></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-amber-900 mb-6">Our Story</h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Every great coffee shop has a story. Ours began with a simple dream: 
            to create a space where community, quality, and creativity come together.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-amber-900 mb-6">The Beginning</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2018 by coffee enthusiasts Maria and James, CupfulCanvas started as a small 
                dream in a cozy corner of downtown. We believed that coffee wasn't just a beverage—it 
                was an experience, a moment of connection, and a canvas for creativity.
              </p>
              <p className="text-gray-600 leading-relaxed">
                What began as a humble 20-seat café has grown into a beloved community hub, but our 
                commitment to quality and personal service remains unchanged.
              </p>
            </div>
            <div className="bg-amber-100 p-8 rounded-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🌱</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-900 mb-4">Our Mission</h3>
                <p className="text-gray-700">
                  To serve exceptional coffee while fostering genuine connections and supporting 
                  sustainable farming practices worldwide.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-amber-100 p-8 rounded-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-white">🤝</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-900 mb-4">Our Values</h3>
                <ul className="text-gray-700 space-y-2">
                  <li>• Quality in every cup</li>
                  <li>• Supporting local communities</li>
                  <li>• Environmental responsibility</li>
                  <li>• Authentic connections</li>
                </ul>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-amber-900 mb-6">What We Stand For</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At CupfulCanvas, we're more than just a coffee shop. We're a place where ideas brew, 
                friendships form, and the community comes together. Every bean we source is carefully 
                selected from sustainable farms, ensuring fair wages for farmers and exceptional 
                quality for our customers.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our baristas are artists, crafting each drink with precision and passion. We believe 
                that great coffee should be accessible to everyone, which is why we offer a range of 
                options to suit every taste and budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              The passionate people behind every perfect cup
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-amber-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl">👩‍💼</span>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Maria Rodriguez</h3>
              <p className="text-amber-600 font-medium mb-3">Co-Founder & Head Roaster</p>
              <p className="text-gray-600 text-sm">
                With 15 years of experience in coffee roasting, Maria ensures every bean meets our 
                exacting standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-amber-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl">👨‍💼</span>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">James Chen</h3>
              <p className="text-amber-600 font-medium mb-3">Co-Founder & Operations</p>
              <p className="text-gray-600 text-sm">
                James brings his business expertise and passion for community building to create 
                the perfect café experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-amber-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Alex Thompson</h3>
              <p className="text-amber-600 font-medium mb-3">Lead Barista</p>
              <p className="text-gray-600 text-sm">
                A latte art champion and coffee brewing expert, Alex trains our team to deliver 
                exceptional drinks every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="bg-amber-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Recognition & Awards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2">Best Local Coffee Shop</h3>
              <p className="text-amber-200">City Magazine 2023</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Excellence in Service</h3>
              <p className="text-amber-200">Business Awards 2022</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold mb-2">Sustainability Leader</h3>
              <p className="text-amber-200">Green Business Council 2023</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;