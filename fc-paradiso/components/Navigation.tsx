"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-primary-700 font-bold text-xl">FC</span>
              </div>
              <span className="font-bold text-xl">FC Paradiso</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-primary-200 transition-colors">
              Home
            </Link>
            <Link href="/squadra" className="hover:text-primary-200 transition-colors">
              Squadra
            </Link>
            <Link href="/calendario" className="hover:text-primary-200 transition-colors">
              Calendario
            </Link>
            <Link href="/classifica" className="hover:text-primary-200 transition-colors">
              Classifica
            </Link>
            <Link href="/contatti" className="hover:text-primary-200 transition-colors">
              Contatti
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary-200 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 rounded-md hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/squadra"
              className="block px-3 py-2 rounded-md hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Squadra
            </Link>
            <Link
              href="/calendario"
              className="block px-3 py-2 rounded-md hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Calendario
            </Link>
            <Link
              href="/classifica"
              className="block px-3 py-2 rounded-md hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Classifica
            </Link>
            <Link
              href="/contatti"
              className="block px-3 py-2 rounded-md hover:bg-primary-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Contatti
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
