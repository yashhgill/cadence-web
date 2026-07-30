import React from 'react';
import { MapPin, Mail, Phone, Star, LogOut } from 'lucide-react';

export default function VendorProfile() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Profile</h1>

      <div className="card mb-8 text-center">
        <div className="text-6xl mb-4">🏰</div>
        <h2 className="text-3xl font-bold text-white">Grand Ballroom KL</h2>
        <div className="flex justify-center gap-4 mt-4">
          <div>
            <p className="text-slate-400">Rating</p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <Star size={20} className="text-yellow-500 fill-yellow-500" />
              <p className="text-2xl font-bold text-white">4.9</p>
            </div>
          </div>
          <div>
            <p className="text-slate-400">Reputation</p>
            <p className="text-2xl font-bold text-white mt-2">98/100</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="card flex items-center gap-4">
          <MapPin className="text-blue-500" size={24} />
          <div>
            <p className="text-slate-400 text-sm">Location</p>
            <p className="text-white font-semibold">Kuala Lumpur, Malaysia</p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <Mail className="text-blue-500" size={24} />
          <div>
            <p className="text-slate-400 text-sm">Email</p>
            <p className="text-white font-semibold">info@ballroom.com</p>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <Phone className="text-blue-500" size={24} />
          <div>
            <p className="text-slate-400 text-sm">Phone</p>
            <p className="text-white font-semibold">+60 3 1234 5678</p>
          </div>
        </div>
      </div>

      <button className="w-full mt-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold flex items-center justify-center gap-2">
        <LogOut size={20} />
        Logout
      </button>
    </div>
  );
}
