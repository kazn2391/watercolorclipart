'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-watercolor-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🎨</span>
            <span className="font-display text-xl font-bold text-watercolor-900 group-hover:text-clay-600 transition-colors">
              Watercolor Clipart
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#cat-clipart" className="text-watercolor-700 hover:text-clay-600 font-body transition-colors">
              Cat Clipart
            </Link>
            <Link href="#woman-art" className="text-watercolor-700 hover:text-clay-600 font-body transition-colors">
              Woman Art
            </Link>
            <Link href="#collections" className="text-watercolor-700 hover:text-clay-600 font-body transition-colors">
              Collections
            </Link>
            <Link href="#about" className="text-watercolor-700 hover:text-clay-600 font-body transition-colors">
              About
            </Link>
            <a 
              href="https://www.etsy.com/shop/suzyflowart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Shop on Etsy
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-watercolor-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6 text-watercolor-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-watercolor-100">
            <Link href="#cat-clipart" className="block px-4 py-2 text-watercolor-700 hover:bg-watercolor-50 rounded">
              Cat Clipart
            </Link>
            <Link href="#woman-art" className="block px-4 py-2 text-watercolor-700 hover:bg-watercolor-50 rounded">
              Woman Art
            </Link>
            <Link href="#collections" className="block px-4 py-2 text-watercolor-700 hover:bg-watercolor-50 rounded">
              Collections
            </Link>
            <Link href="#about" className="block px-4 py-2 text-watercolor-700 hover:bg-watercolor-50 rounded">
              About
            </Link>
            <a 
              href="https://www.etsy.com/shop/suzyflowart" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block btn btn-primary text-center"
            >
              Shop on Etsy
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
