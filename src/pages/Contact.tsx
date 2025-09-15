function Contact() {
  return (
    <div className="bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <section className="bg-amber-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Visit Us</h1>
          <p className="text-xl text-amber-200">
            We'd love to see you! Come experience the CupfulCanvas difference
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl font-bold text-amber-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Location</h3>
                    <p className="text-gray-600">
                      123 Coffee Street<br />
                      Brew City, BC 12345<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Phone</h3>
                    <p className="text-gray-600">
                      <a href="tel:+15551234273" className="hover:text-amber-600 transition-colors">
                        (555) 123-BREW
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✉️</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Email</h3>
                    <p className="text-gray-600">
                      <a href="mailto:hello@cupfulcanvas.com" className="hover:text-amber-600 transition-colors">
                        hello@cupfulcanvas.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🌐</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-900 mb-2">Social Media</h3>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Instagram</a>
                      <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Facebook</a>
                      <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Twitter</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours & Map */}
            <div>
              <h2 className="text-3xl font-bold text-amber-900 mb-8">Hours & Location</h2>
              
              {/* Hours */}
              <div className="bg-white p-8 rounded-2xl shadow-lg mb-8">
                <h3 className="text-2xl font-bold text-amber-900 mb-6">Opening Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Monday - Friday</span>
                    <span className="text-amber-600 font-semibold">6:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Saturday</span>
                    <span className="text-amber-600 font-semibold">7:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Sunday</span>
                    <span className="text-amber-600 font-semibold">8:00 AM - 6:00 PM</span>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-4">🗺️</div>
                  <p className="text-lg font-medium">Interactive Map</p>
                  <p className="text-sm">123 Coffee Street, Brew City</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-amber-900 text-center mb-12">What Makes Us Special</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚗</span>
              </div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">Free Parking</h3>
              <p className="text-gray-600 text-sm">Convenient parking available for all customers</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📶</span>
              </div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">Free WiFi</h3>
              <p className="text-gray-600 text-sm">High-speed internet perfect for work or study</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">♿</span>
              </div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">Accessible</h3>
              <p className="text-gray-600 text-sm">Fully wheelchair accessible with ramp entrance</p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🐕</span>
              </div>
              <h3 className="text-lg font-bold text-amber-900 mb-2">Pet Friendly</h3>
              <p className="text-gray-600 text-sm">Well-behaved pets welcome on our outdoor patio</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Visit?</h2>
          <p className="text-xl text-amber-200 mb-8">
            We can't wait to serve you the perfect cup of coffee. See you soon!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+15551234273" 
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Call Us Now
            </a>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;