import React, { useState } from "react";

const ProductModal = ({ isOpen, onClose, product }) => {
  const [activeTab, setActiveTab] = useState("Front");

  if (!isOpen || !product) return null;

  const tabs = ["Front", "Top", "Side", "Video"];

  const media = {
    Front: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
    Top: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80",
    Side: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
    Video: "https://www.w3schools.com/html/mov_bbb.mp4",
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div
        className="bg-white rounded-3xl max-w-5xl w-full transform transition-all duration-300 scale-100 overflow-hidden"
        style={{ fontFamily: "Garamond, serif" }}
      >
        {/* Header + Close */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
          <div>
            <h1 className="text-4xl text-gray-800 mb-1">{product.name}</h1>
            <p className="text-2xl text-yellow-500 font-semibold">${product.price ?? 2499}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            title="Close"
          >
            <svg
              className="w-7 h-7"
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
        </div>

        {/* Scrollable content wrapper (keeps rounded corners visible) */}
        <div className="max-h-[75vh] overflow-y-auto custom-scrollbar">
          <div className="p-8 space-y-12">
            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Column */}
              <div>
                {/* Tabs */}
                <div className="flex items-center gap-2 mb-4 bg-gray-100 p-2 rounded-xl">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 text-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-white text-gray-900"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Media */}
                <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                  {activeTab === "Video" ? (
                    <video
                      controls
                      src={media.Video}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={media[activeTab]}
                      alt={`${product.name} ${activeTab}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-10 text-gray-700 leading-relaxed">
                {/* Description */}
                <section>
                  <h2 className="text-2xl mb-3 text-gray-800">Description</h2>
                  <p>
                    An exquisite handcrafted piece featuring a stunning gemstone
                    arrangement. Perfect for any special occasion — timeless and
                    elegant.
                  </p>
                </section>

                <hr className="border-gray-200" />

                {/* Specifications */}
                <section>
                  <h2 className="text-2xl mb-3 text-gray-800">Specifications</h2>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    <Spec label="Category" value="Rings" />
                    <Spec label="Sub-Category" value="Halo" />
                    <Spec label="Metal" value="Gold" />
                    <Spec label="Gemstone" value="Diamond" />
                  </div>
                </section>

                <hr className="border-gray-200" />

                {/* Diamond Specs */}
                <section>
                  <h2 className="text-2xl mb-3 text-gray-800">Diamond Specs</h2>
                  <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                    <Spec label="Shape" value="Round" />
                    <Spec label="Size" value="3mm" />
                    <Spec label="DIA PCS" value="12" />
                    <Spec label="CTS" value="1.5" />
                    <Spec label="Rate" value="1500" />
                    <Spec label="Amount" value="2250" />
                  </div>
                </section>

                <hr className="border-gray-200" />

                {/* Gold Specs */}
                <section>
                  <h2 className="text-2xl mb-3 text-gray-800">Gold Specs</h2>
                  <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                    <Spec label="GR. WT" value="5.5" />
                    <Spec label="NET WT" value="5.2" />
                    <Spec label="Gold Amt" value="350" />
                    <Spec label="Making" value="80" />
                    <Spec label="Labour" value="50" />
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Tailwind animation */}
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

        /* Custom Scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: white;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #444;
          border-radius: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

// Small reusable spec field
const Spec = ({ label, value }) => (
  <div>
    <p className="text-gray-500 text-sm mb-1">{label}</p>
    <p className="font-semibold text-gray-800">{value}</p>
  </div>
);

export default ProductModal;
