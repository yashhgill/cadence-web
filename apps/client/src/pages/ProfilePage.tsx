import React from 'react';
import { User, Mail, Phone, MapPin, Heart, LogOut } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">My Profile</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="card text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <User size={48} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">John Doe</h2>
          <p className="text-slate-400 mb-4">Event Organizer</p>
          <button className="w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2">
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Account Info */}
        <div className="md:col-span-2 space-y-4">
          {/* Email */}
          <div className="card">
            <div className="flex items-start gap-4">
              <Mail className="text-blue-500 mt-1" />
              <div className="flex-1">
                <p className="text-slate-400 text-sm">Email Address</p>
                <p className="text-white font-semibold">john@example.com</p>
              </div>
              <button className="text-blue-500 hover:text-blue-400">Edit</button>
            </div>
          </div>

          {/* Phone */}
          <div className="card">
            <div className="flex items-start gap-4">
              <Phone className="text-blue-500 mt-1" />
              <div className="flex-1">
                <p className="text-slate-400 text-sm">Phone Number</p>
                <p className="text-white font-semibold">+60 12 3456 7890</p>
              </div>
              <button className="text-blue-500 hover:text-blue-400">Edit</button>
            </div>
          </div>

          {/* Location */}
          <div className="card">
            <div className="flex items-start gap-4">
              <MapPin className="text-blue-500 mt-1" />
              <div className="flex-1">
                <p className="text-slate-400 text-sm">Location</p>
                <p className="text-white font-semibold">Kuala Lumpur, Malaysia</p>
              </div>
              <button className="text-blue-500 hover:text-blue-400">Edit</button>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-white mb-4">Preferences</h3>
        <div className="card space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-white">Email Notifications</label>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between border-t border-slate-700 pt-4">
            <label className="text-white">SMS Notifications</label>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between border-t border-slate-700 pt-4">
            <label className="text-white">Marketing Emails</label>
            <input type="checkbox" className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-8">
        <h3 className="text-2xl font-bold text-white mb-4">Payment Methods</h3>
        <div className="card">
          <div className="flex items-center justify-between p-4 border border-slate-700 rounded-lg">
            <div>
              <p className="text-white font-semibold">Visa ending in 4242</p>
              <p className="text-slate-400 text-sm">Expires 12/26</p>
            </div>
            <button className="text-slate-400 hover:text-red-500">Remove</button>
          </div>
        </div>
        <button className="mt-4 w-full py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition font-semibold">
          Add Payment Method
        </button>
      </div>
    </div>
  );
}
