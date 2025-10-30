import React, { useState } from "react";
import Filter from "../Filter"; // ✅ Import Filter
import ProductModal from "../modals/ProductModal";

const OurCollection = () => {
  // Modal control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Product list (with names)
  const products = [
    {
      id: 1,
      name: "Ethereal Diamond Ring",
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
    },
    {
      id: 2,
      name: "Celestial Sapphire Necklace",
      image:
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
    },
    {
      id: 3,
      name: "Golden Halo Earrings",
      image:
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80",
    },
    {
      id: 4,
      name: "Platinum Engagement Ring",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
    },
    {
      id: 5,
      name: "Rose Gold Eternity Band",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"
    },
    {
      id: 6,
      name: "Gold Chain Bracelet",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
    }
  ];

  // Handle click on product
  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Navbar /> — can add later */}

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1
            className="text-5xl md:text-6xl mb-4 text-gray-900"
            style={{ fontFamily: "Georgia, serif", fontWeight: 400 }}
          >
            Our Collection
          </h1>
          <p className="text-gray-600 text-lg">
            Explore our exquisite selection of handcrafted jewellery.
          </p>
        </div>

        {/* ✅ Filter Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
          <p className="text-gray-600">
            Showing {products.length} of {products.length} products
          </p>
          <Filter />
        </div>

        {/* ✅ Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onClick={() => handleProductClick(product)}
            >
              <div className="aspect-4/5 overflow-hidden bg-gray-200">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* ✅ Product Name below image */}
              <h3
                className="text-lg mt-3 text-gray-800 text-center"
                style={{ fontFamily: "Georgia, serif" }}
              >
                {product.name}
              </h3>
            </div>
          ))}
        </div>
      </main>

      {/* ✅ Product Modal (opens when product is clicked) */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
      />
    </div>
  );
};

export default OurCollection;
