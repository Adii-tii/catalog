import React, { useState } from "react";
import { Plus, Edit3, Trash2 } from "lucide-react";
import AddProductModal from "../modals/AddProductModal";

const AdminDashboard = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Ethereal Diamond Ring",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=200&q=80",
    },
    {
      id: 2,
      name: "Crimson Ruby Necklace",
      price: 1899,
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=200&q=80",
    },
    {
      id: 3,
      name: "Verdant Emerald Earrings",
      price: 3200,
      image:
        "https://images.unsplash.com/photo-1499810631641-541e76d678a2?w=200&q=80",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (newProduct) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...newProduct, id: p.id } : p))
      );
    } else {
      setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Title */}
        <h1
          className="text-5xl mb-12 text-gray-800 tracking-wide text-center sm:text-left"
          style={{ fontFamily: "Garamond, serif" }}
        >
          Admin Dashboard
        </h1>

        {/* Manage Products Section */}
        <div className="bg-white rounded-2xl duration-300 p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2
              className="text-3xl text-gray-800"
              style={{ fontFamily: "Garamond, serif" }}
            >
              Manage Products
            </h2>

            <button
              onClick={handleAddProduct}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg hover:bg-gray-900 transition-all shadow-sm hover:shadow-md text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block border border-gray-200 rounded-lg overflow-hidden">
            <div className="grid grid-cols-12 gap-4 bg-gray-50 px-6 py-4 border-b border-gray-200 text-sm font-semibold text-gray-600">
              <div className="col-span-2">Image</div>
              <div className="col-span-5">Name</div>
              <div className="col-span-3">Price</div>
              <div className="col-span-2 text-center">Actions</div>
            </div>

            <div className="divide-y divide-gray-100">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50 transition"
                >
                  <div className="col-span-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg shadow-sm border border-gray-200"
                    />
                  </div>
                  <div className="col-span-5 text-gray-900 font-medium">
                    {product.name}
                  </div>
                  <div className="col-span-3 text-gray-800 font-semibold">
                    ${product.price.toLocaleString()}
                  </div>
                  <div className="col-span-2 flex justify-center gap-4">
                    <button
                      onClick={() => handleEdit(product)}
                      className="text-gray-600 hover:text-gray-900 transition-colors"
                      title="Edit"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile View */}
          <div className="md:hidden space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                  />
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium text-lg">
                      {product.name}
                    </p>
                    <p className="text-gray-600 mt-1 font-semibold">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-4">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-10 text-gray-500 italic">
              No products yet. Click “Add Product” to get started.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProduct}
        product={editingProduct}
      />
    </div>
  );
};

export default AdminDashboard;
