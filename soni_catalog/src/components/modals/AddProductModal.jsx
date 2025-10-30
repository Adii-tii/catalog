import React, { useState } from 'react';

const AddProductModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [formData, setFormData] = useState({
    productName: '',
    description: '',
    price: 0,
    productCategory: 'Rings',
    subCategory: 'Other',
    metalType: 'Gold',
    gemstoneType: 'None',
    colourStonePcs: '',
    colourStoneWt: '',
    colourStoneRate: '',
    colourStoneAmt: '',
    diamondShape: '',
    diamondSize: '',
    diamondDiaPcs: '',
    diamondCts: '',
    diamondRate: '',
    diamondAmt: '',
    goldGrWt: '',
    goldNetWt: '',
    goldAmt: '',
    making: '',
    labour: '',
    frontViewUrl: '',
    topViewUrl: '',
    sideViewUrl: '',
    videoUrl: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    console.log('Save product:', formData);
    onClose();
  };

  if (!isOpen) return null;

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'specs', label: 'Specifications' },
    { id: 'media', label: 'Media' }
  ];

  return (
    <div className="fixed inset-0  bg-black/40  backdrop-blur-xs bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden relative flex flex-col animate-fadeIn">
        {/* Header */}
        <div className="p-8 pb-0">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors z-10"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <h1 className="text-3xl mb-6" style={{ fontFamily: 'Garamond, serif' }}>
            Add New Product
          </h1>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-pink-500'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {/* ------------------- DETAILS TAB ------------------- */}
          {activeTab === 'details' && (
            <div className="space-y-8">
              {/* Product Details Section */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Product Details</h2>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleInputChange}
                    placeholder="e.g. Diamond Necklace"
                    className="w-full px-4 py-3 border border-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the product"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
              </div>

              {/* Categorization Section */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Categorization</h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Product Category
                    </label>
                    <select
                      name="productCategory"
                      value={formData.productCategory}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 appearance-none bg-white"
                    >
                      <option>Rings</option>
                      <option>Necklaces</option>
                      <option>Earrings</option>
                      <option>Bracelets</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Sub-Category
                    </label>
                    <select
                      name="subCategory"
                      value={formData.subCategory}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 appearance-none bg-white"
                    >
                      <option>Other</option>
                      <option>Halo</option>
                      <option>Solitaire</option>
                      <option>Vintage</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Metal Type
                    </label>
                    <select
                      name="metalType"
                      value={formData.metalType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 appearance-none bg-white"
                    >
                      <option>Gold</option>
                      <option>Silver</option>
                      <option>Platinum</option>
                      <option>Rose Gold</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Gemstone Type
                    </label>
                    <select
                      name="gemstoneType"
                      value={formData.gemstoneType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 appearance-none bg-white"
                    >
                      <option>None</option>
                      <option>Diamond</option>
                      <option>Ruby</option>
                      <option>Emerald</option>
                      <option>Sapphire</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------------- SPECS TAB ------------------- */}
          {activeTab === 'specs' && (
            <div className="space-y-8">
              {/* Colour Stone Specs */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Colour Stone Specs</h2>

                <div className="grid grid-cols-4 gap-4">
                  {['colourStonePcs', 'colourStoneWt', 'colourStoneRate', 'colourStoneAmt'].map(
                    (field, idx) => {
                      const labels = ['PCS', 'WT', 'RATE', 'AMT'];
                      return (
                        <div key={field}>
                          <label className="block text-xs font-medium mb-2">
                            {labels[idx]}
                          </label>
                          <input
                            type="text"
                            name={field}
                            value={formData[field]}
                            onChange={handleInputChange}
                            placeholder={`e.g. ${idx === 0 ? '1' : ''}`}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                          />
                        </div>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Diamond Specs */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Diamond Specs</h2>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium mb-2">Shape</label>
                    <input
                      type="text"
                      name="diamondShape"
                      value={formData.diamondShape}
                      onChange={handleInputChange}
                      placeholder="e.g. Round"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-2">Size</label>
                    <input
                      type="text"
                      name="diamondSize"
                      value={formData.diamondSize}
                      onChange={handleInputChange}
                      placeholder="e.g. 5mm"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-2">DIA PCS</label>
                    <input
                      type="text"
                      name="diamondDiaPcs"
                      value={formData.diamondDiaPcs}
                      onChange={handleInputChange}
                      placeholder="e.g. 10"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-2">CTS</label>
                    <input
                      type="text"
                      name="diamondCts"
                      value={formData.diamondCts}
                      onChange={handleInputChange}
                      placeholder="e.g. 0.5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-2">RATE</label>
                    <input
                      type="text"
                      name="diamondRate"
                      value={formData.diamondRate}
                      onChange={handleInputChange}
                      placeholder="e.g. 2000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-2">AMT</label>
                    <input
                      type="text"
                      name="diamondAmt"
                      value={formData.diamondAmt}
                      onChange={handleInputChange}
                      placeholder="e.g. 1000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>
              </div>

              {/* Gold Specs */}
              <div>
                <h2 className="text-xl font-semibold mb-6">Gold Specs</h2>

                <div className="grid grid-cols-5 gap-4">
                  {[
                    ['goldGrWt', 'GR. WT'],
                    ['goldNetWt', 'NET WT'],
                    ['goldAmt', 'GOLD AMT'],
                    ['making', 'MAKING'],
                    ['labour', 'LABOUR']
                  ].map(([name, label]) => (
                    <div key={name}>
                      <label className="block text-xs font-medium mb-2">
                        {label}
                      </label>
                      <input
                        type="text"
                        name={name}
                        value={formData[name]}
                        onChange={handleInputChange}
                        placeholder="e.g. ..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ------------------- MEDIA TAB ------------------- */}
          {activeTab === 'media' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Media</h2>

              <div className="space-y-4">
                {[
                  ['frontViewUrl', 'Front View Image URL'],
                  ['topViewUrl', 'Top View Image URL'],
                  ['sideViewUrl', 'Side View Image URL'],
                  ['videoUrl', 'Video URL']
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="block text-sm font-medium mb-2">
                      {label}
                    </label>
                    <input
                      type="text"
                      name={name}
                      value={formData[name]}
                      onChange={handleInputChange}
                      placeholder="https://..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 pt-4 border-t border-gray-200">
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="px-8 py-3 bg-pink-300 text-gray-900 rounded-lg hover:bg-pink-400 transition-colors font-medium"
            >
              Save Product
            </button>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar */}
      <style jsx>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.97);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1a1a1a;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: white;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #444;
        }
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #555;
        }
      `}</style>
    </div>
  );
};

export default AddProductModal;
