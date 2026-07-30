import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-800 border-t border-slate-700 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="text-lg font-bold text-white">Cadence</span>
            </div>
            <p className="text-slate-400 text-sm">Global event booking platform</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Browse Venues</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Browse Vendors</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">How It Works</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">FAQs</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">About</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Blog</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Mail size={16} />
                support@cadence.co
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Phone size={16} />
                +60 1 2345 6789
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin size={16} />
                Kuala Lumpur, Malaysia
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
            <p>© 2026 Cadence. All rights reserved by HarNova Technology.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookie Policy</a>
            </div>
            <div className="flex items-center gap-1">
              Made with <Heart size={16} className="text-red-500" /> for events
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
