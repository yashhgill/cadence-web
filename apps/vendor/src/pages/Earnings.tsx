import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function VendorEarnings() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Earnings</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="card">
          <p className="text-slate-400 text-sm">Total Earnings</p>
          <p className="text-4xl font-bold text-white mt-2">RM 145,000</p>
          <div className="flex items-center gap-2 text-green-500 mt-2">
            <TrendingUp size={16} />
            <span className="text-sm">+RM 45,000 this month</span>
          </div>
        </div>

        <div className="card">
          <p className="text-slate-400 text-sm">Next Payout</p>
          <p className="text-3xl font-bold text-white mt-2">RM 10,500</p>
          <p className="text-slate-400 text-sm mt-2">August 31, 2026</p>
        </div>

        <div className="card">
          <p className="text-slate-400 text-sm">Confirmed Bookings</p>
          <p className="text-3xl font-bold text-white mt-2">12</p>
          <p className="text-slate-400 text-sm mt-2">This month</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold text-white mb-4">Payment Breakdown</h2>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex justify-between items-center pb-3 border-b border-slate-700 last:border-0">
              <div>
                <p className="text-white font-semibold">Booking #{1000 + i}</p>
                <p className="text-slate-400 text-sm">Dec {15 + i}, 2026</p>
              </div>
              <p className="text-lg font-bold text-green-500">+RM 5,000</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
