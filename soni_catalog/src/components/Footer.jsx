import React from "react";
import logo from '../assets/logo.png';
const MinimalFooter = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-12 text-center">
        {/* Brand Logo / Name */}
        <div className="flex flex-col items-center space-y-2">
          <img src={logo} alt="Soni Gems & Jewels" className="h-12 w-auto object-contain" />
          <h2
            className="text-xl tracking-wide text-gray-800"
            style={{ fontFamily: "Garamond, serif" }}
          >
            SONI GEMS & JEWELS
          </h2>
          <p className="text-gray-500 text-sm mt-1 font-light tracking-wide max-w-md">
            Timeless craftsmanship. Exquisite design. Inspired by heritage.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8 w-24 mx-auto"></div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          {/* Instagram */}
          <a
            href="#"
            aria-label="Instagram"
            className="text-gray-400 hover:text-pink-500 transition-transform transform hover:scale-110"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.2c3.2 0 3.6.01 4.9.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.91s-.01 3.64-.07 4.91c-.15 3.23-1.67 4.77-4.92 4.92-1.27.06-1.65.07-4.9.07s-3.63-.01-4.9-.07c-3.24-.15-4.77-1.69-4.92-4.92C2.2 15.64 2.2 15.26 2.2 12s0-3.63.07-4.9C2.42 3.87 3.96 2.34 7.2 2.2 8.47 2.14 8.85 2.1 12 2.1zm0 1.8c-3.16 0-3.52.01-4.76.07-2.57.12-3.77 1.32-3.89 3.89-.06 1.24-.07 1.6-.07 4.76s.01 3.52.07 4.76c.12 2.57 1.32 3.77 3.89 3.89 1.24.06 1.6.07 4.76.07s3.52-.01 4.76-.07c2.57-.12 3.77-1.32 3.89-3.89.06-1.24.07-1.6.07-4.76s-.01-3.52-.07-4.76c-.12-2.57-1.32-3.77-3.89-3.89-1.24-.06-1.6-.07-4.76-.07zM12 5.8a6.2 6.2 0 1 1 0 12.4A6.2 6.2 0 0 1 12 5.8zm4.9-1.7a1.44 1.44 0 1 1 0 2.88 1.44 1.44 0 0 1 0-2.88z" />
            </svg>
          </a>

          {/* X (Twitter) */}
          <a
            href="#"
            aria-label="X (Twitter)"
            className="text-gray-400 hover:text-pink-500 transition-transform transform hover:scale-110"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M18.244 2H21.5l-7.27 8.307L22 22h-6.777l-5.31-6.48L3.5 22H.243l7.78-8.89L2 2h6.858l4.827 5.92L18.244 2zM7.39 4.124H5.086l11.44 14.73h2.377L7.39 4.124z" />
            </svg>
          </a>

          {/* Facebook */}
          <a
            href="#"
            aria-label="Facebook"
            className="text-gray-400 hover:text-pink-500 transition-transform transform hover:scale-110"
          >
            <svg
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24h11.483v-9.294H9.847V11.08h2.961V8.413c0-2.932 1.793-4.532 4.415-4.532 1.256 0 2.336.093 2.648.135v3.07l-1.818.001c-1.426 0-1.701.678-1.701 1.672v2.192h3.396l-.443 3.626h-2.953V24h5.789C23.403 24 24 23.403 24 22.676V1.325C24 .597 23.403 0 22.675 0z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-400 mt-10">
          © 2025 Soni Gems & Jewels. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default MinimalFooter;
