import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Heart, LogOut } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="text-xl font-bold text-white hidden sm:inline">Cadence Vendor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-300 hover:text-white transition">
              Home
            </Link>
            <Link to="/search" className="text-slate-300 hover:text-white transition">
              Browse
            </Link>
            <Link to="/bookings" className="text-slate-300 hover:text-white transition">
              My Bookings
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-slate-300 hover:text-white transition">
              <Heart size={20} />
            </button>
            <Link to="/profile" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
              Profile
            </Link>
            <button className="p-2 text-slate-300 hover:text-red-500 transition">
              <LogOut size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-slate-700">
            <Link to="/" className="block px-4 py-2 text-slate-300 hover:text-white">
              Home
            </Link>
            <Link to="/search" className="block px-4 py-2 text-slate-300 hover:text-white">
              Browse
            </Link>
            <Link to="/bookings" className="block px-4 py-2 text-slate-300 hover:text-white">
              My Bookings
            </Link>
            <Link to="/profile" className="block px-4 py-2 text-slate-300 hover:text-white">
              Profile
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
