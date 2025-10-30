import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react"; // clean icons

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Collections", path: "/" },
    { name: "About Us", path: "/aboutus" },
    { name: "Admin", path: "/admin" },
  ];

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo + Brand Name */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center space-x-3 hover:opacity-90 transition-opacity"
          >
            <img
              src={logo}
              alt="Soni Gems & Jewels"
              className="h-10 w-auto object-contain"
            />
            <span
              className="text-lg md:text-xl font-medium tracking-wide text-gray-800"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              SONI GEMS & JEWELS
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== "/" && location.pathname.startsWith(link.path));

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
                    isActive
                      ? "text-pink-600 after:absolute after:content-[''] after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-pink-500"
                      : "text-gray-600 hover:text-pink-500"
                  }`}
                  style={{ fontFamily: '"Inter", sans-serif' }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-pink-600 transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg animate-fadeIn">
          <div className="flex flex-col items-center space-y-4 py-4">
            {links.map((link) => {
              const isActive =
                location.pathname === link.path ||
                (link.path !== "/" && location.pathname.startsWith(link.path));

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={`relative text-sm font-semibold uppercase tracking-widest transition-colors duration-200 ${
                    isActive
                      ? "text-pink-600 after:absolute after:content-[''] after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-pink-500"
                      : "text-gray-600 hover:text-pink-500"
                  }`}
                  style={{ fontFamily: '"Inter", sans-serif' }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Simple fade animation for mobile dropdown */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease forwards;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
