import React from 'react';

export default function VendorBookings() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Booking Requests</h1>
      <div className="card">
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="p-4 border border-slate-700 rounded-lg flex justify-between items-center hover:border-blue-500 transition">
              <div>
                <p className="font-semibold text-white">Event #{1000 + i}</p>
                <p className="text-sm text-slate-400">Sarah Ahmad • 200 guests • RM 5,000</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-semibold">
                  Accept
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-semibold">
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
