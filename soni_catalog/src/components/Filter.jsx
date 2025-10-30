import React, { useState, Fragment } from "react";
import { BsFilter } from "react-icons/bs";
import { FiChevronDown } from "react-icons/fi";
import { Check, X } from "lucide-react";

// --- CheckboxItem ---
const CheckboxItem = ({ label }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <label className="flex items-center space-x-3 cursor-pointer">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={() => setIsChecked(!isChecked)}
        className="hidden"
      />
      <span
        className={`flex items-center justify-center w-5 h-5 border rounded-sm transition-all duration-200 ${
          isChecked
            ? "bg-yellow-500 border-yellow-500"
            : "bg-transparent border-gray-300"
        }`}
      >
        {isChecked && <Check className="w-4 h-4 text-white" />}
      </span>
      <span
        className="text-gray-700 text-sm"
        style={{ fontFamily: '"Inter", sans-serif' }}
      >
        {label}
      </span>
    </label>
  );
};

// --- FilterSection ---
const FilterSection = ({ title, options }) => (
  <div className="py-5 border-b border-gray-200">
    <h3
      className="text-sm font-semibold uppercase tracking-wider text-black mb-3"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      {title}
    </h3>
    <div className="space-y-3">
      {options.map((option) => (
        <CheckboxItem key={option} label={option} />
      ))}
    </div>
  </div>
);

// --- Floating Filter Sidebar ---
const FilterSidebar = ({ isOpen, onClose }) => {
  const categories = [
    "Rings",
    "Necklaces",
    "Earrings",
    "Bangles",
    "Pendants",
    "Bracelets",
    "Broach",
  ];
  const metalTypes = ["Gold", "Silver"];
  const gemstoneTypes = ["Ruby", "Blue Sapphire"];

  return (
    <Fragment>
      <div
        className={`fixed top-20 left-6 w-80 h-[85vh] rounded-2xl shadow-2xl backdrop-blur-md bg-white/80 border border-gray-200/70 transition-all duration-300 z-40 ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "-translate-x-[120%] opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-200/70">
          <h2
            className="text-2xl text-gray-800"
            style={{ fontFamily: '"EB Garamond", serif' }}
          >
            Filters
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto h-[calc(100%-73px)]">
          <FilterSection title="Category" options={categories} />
          <FilterSection title="Metal Type" options={metalTypes} />
          <FilterSection title="Gemstone Type" options={gemstoneTypes} />
        </div>
      </div>
    </Fragment>
  );
};

// --- Main Filter Component ---
const Filter = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortOption, setSortOption] = useState("default");

  return (
    <div className="flex items-center space-x-4">
      {/* Floating Sidebar */}
      <FilterSidebar
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />

      {/* Filter Button */}
      <button
        onClick={() => setIsFilterOpen(true)}
        className="flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
      >
        <BsFilter className="mr-2 h-4 w-4" aria-hidden="true" />
        Filter By
      </button>

      {/* Sort Dropdown */}
      <div className="relative">
        <select
          id="sort"
          name="sort"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="appearance-none block w-full pl-3 pr-10 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
        >
          <option value="default">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <FiChevronDown className="h-5 w-5 text-gray-400" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default Filter;
