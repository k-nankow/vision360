"use client";

import { useState } from "react";

export default function Navbar() {
  const [language, setLanguage] = useState("EN");

  return (
    <nav className="fixed w-full top-0 left-0 z-50 backdrop-blur-md bg-black/60 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">
          Vision<span className="text-blue-500">360</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#" className="hover:text-white transition">Portfolio</a>
          <a href="#" className="hover:text-white transition">Industries</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
          <a href="#" className="hover:text-white transition">Reviews</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

        {/* Language Switch */}
        <button
          onClick={() => setLanguage(language === "EN" ? "BG" : "EN")}
          className="border border-gray-600 px-4 py-1 rounded-xl hover:border-white transition"
        >
          {language}
        </button>
      </div>
    </nav>
  );
}