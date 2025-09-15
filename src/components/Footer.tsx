function Footer() {
  return (
    <footer className="bg-amber-900 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">☕</span>
              </div>
              <span className="text-xl font-bold">CupfulCanvas</span>
            </div>
            <p className="text-amber-200 text-sm">
              Crafting the perfect cup of coffee, one brew at a time.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-amber-200">
              <p>📍 123 Coffee Street, Brew City</p>
              <p>📞 (555) 123-BREW</p>
              <p>✉️ hello@cupfulcanvas.com</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-semibold mb-4">Hours</h3>
            <div className="space-y-2 text-sm text-amber-200">
              <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
              <p>Saturday: 7:00 AM - 9:00 PM</p>
              <p>Sunday: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center text-sm text-amber-200">
          <p>&copy; 2024 CupfulCanvas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;