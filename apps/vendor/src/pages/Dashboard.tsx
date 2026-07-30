import React from 'react';
import { BookOpen, DollarSign, Star, Calendar } from 'lucide-react';

export default function VendorDashboard() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Grand Ballroom KL</h1>
        <p className="text-slate-400 mt-2">Venue | Kuala Lumpur</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: BookOpen, label: 'Pending', value: '2', color: 'text-blue-500' },
          { icon: Calendar, label: 'Confirmed', value: '12', color: 'text-green-500' },
          { icon: DollarSign, label: 'This Month', value: 'RM 45k', color: 'text-yellow-500' },
          { icon: Star, label: 'Rating', value: '4.9★', color: 'text-purple-500' },
        ].map((kpi, i) => (
          <div key={i} className="card">
            <p className="text-slate-400 text-sm mb-2">{kpi.label}</p>
            <p className="text-2xl font-bold text-white">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Bookings */}
      <div className="card">
        <h2 className="text-2xl font-bold text-white mb-4">Recent Bookings</h2>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-4 bg-slate-800 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-semibold text-white">Booking #{1000 + i}</p>
                <p className="text-sm text-slate-400">200 guests • Dec {15 + i}</p>
              </div>
              <span className="px-3 py-1 bg-yellow-500 bg-opacity-20 text-yellow-400 rounded-full text-sm font-semibold">
                Pending
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
