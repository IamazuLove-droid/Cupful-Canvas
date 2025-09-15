function Menu() {
  const menuCategories = [
    {
      title: "Signature Coffees",
      items: [
        {
          name: "Canvas Blend",
          description: "Our signature house blend with notes of chocolate and caramel",
          price: "$4.50",
          image: "https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg?auto=compress&cs=tinysrgb&h=350"
        },
        {
          name: "Artisan Espresso",
          description: "Rich, bold espresso shot crafted to perfection",
          price: "$3.25",
          image: "https://images.pexels.com/photos/3556686/pexels-photo-3556686.jpeg?auto=compress&cs=tinysrgb&h=350"
        },
        {
          name: "Golden Latte",
          description: "Smooth espresso with steamed milk and beautiful latte art",
          price: "$5.25",
          image: "https://images.pexels.com/photos/8641247/pexels-photo-8641247.jpeg?auto=compress&cs=tinysrgb&h=350"
        },
        {
          name: "Velvet Cappuccino",
          description: "Classic cappuccino with perfectly frothed milk",
          price: "$4.75",
          image: "https://images.pexels.com/photos/3371220/pexels-photo-3371220.jpeg?auto=compress&cs=tinysrgb&h=350"
        }
      ]
    },
    {
      title: "Specialty Drinks",
      items: [
        {
          name: "Caramel Macchiato",
          description: "Espresso with vanilla syrup, steamed milk, and caramel drizzle",
          price: "$5.75"
        },
        {
          name: "Mocha Delight",
          description: "Rich chocolate and espresso topped with whipped cream",
          price: "$5.50"
        },
        {
          name: "Vanilla Bean Frappé",
          description: "Iced coffee blend with vanilla and whipped cream",
          price: "$6.25"
        },
        {
          name: "Chai Spice Latte",
          description: "Aromatic chai spices with steamed milk",
          price: "$4.95"
        }
      ]
    },
    {
      title: "Cold Brews & Iced",
      items: [
        {
          name: "Cold Brew Classic",
          description: "Smooth, slow-steeped cold brew coffee",
          price: "$4.25"
        },
        {
          name: "Iced Americano",
          description: "Espresso shots over ice with cold water",
          price: "$3.75"
        },
        {
          name: "Nitro Cold Brew",
          description: "Cold brew infused with nitrogen for a creamy texture",
          price: "$5.25"
        },
        {
          name: "Iced Caffe Latte",
          description: "Espresso and cold milk over ice",
          price: "$4.95"
        }
      ]
    },
    {
      title: "Pastries & Treats",
      items: [
        {
          name: "Artisan Croissant",
          description: "Buttery, flaky croissant baked fresh daily",
          price: "$3.50"
        },
        {
          name: "Blueberry Muffin",
          description: "Moist muffin bursting with fresh blueberries",
          price: "$3.25"
        },
        {
          name: "Chocolate Chip Cookie",
          description: "Warm, gooey cookie with premium chocolate chips",
          price: "$2.75"
        },
        {
          name: "Avocado Toast",
          description: "Multigrain bread topped with fresh avocado and seasonings",
          price: "$7.95"
        }
      ]
    }
  ];

  return (
    <div className="bg-gradient-to-b from-amber-50 to-white min-h-screen">
      {/* Header */}
      <section className="bg-amber-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Our Menu</h1>
          <p className="text-xl text-amber-200">
            Discover our carefully crafted selection of premium coffees and delicious treats
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {menuCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <h2 className="text-3xl font-bold text-amber-900 text-center mb-12">
                {category.title}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    {item.image && (
                      <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }}></div>
                    )}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                        <span className="text-xl font-bold text-amber-600">{item.price}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers */}
      <section className="bg-amber-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-amber-900 mb-8">Daily Specials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Happy Hour</h3>
              <p className="text-gray-600 mb-4">20% off all specialty drinks</p>
              <p className="text-amber-600 font-semibold">Monday - Friday, 2-4 PM</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Weekend Brunch</h3>
              <p className="text-gray-600 mb-4">Free pastry with any coffee purchase</p>
              <p className="text-amber-600 font-semibold">Saturday & Sunday, 9-11 AM</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Menu;