import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';

export default function MyBookingsPage() {
  const bookings = [
    { id: 1, vendor: 'Grand Ballroom KL', date: 'Dec 15, 2026', guests: 200, status: 'Confirmed', amount: 5000 },
    { id: 2, vendor: 'Savory Kitchen', date: 'Dec 15, 2026', guests: 200, status: 'Confirmed', amount: 3500 },
    { id: 3, vendor: 'Lens & Light', date: 'Dec 15, 2026', guests: 200, status: 'Pending', amount: 4000 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">My Bookings</h1>

      <div className="space-y-4">
        {bookings.map(booking => (
          <div key={booking.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{booking.vendor}</h3>
                <div className="flex gap-4 mt-2 text-slate-400">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {booking.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    {booking.guests} guests
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  booking.status === 'Confirmed'
                    ? 'bg-green-500 text-white'
                    : 'bg-yellow-500 text-black'
                }`}>
                  {booking.status}
                </span>
                <p className="text-2xl font-bold text-white mt-2">RM {booking.amount.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-slate-700">
              <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                View Details
              </button>
              <button className="flex-1 py-2 border border-slate-600 text-white rounded-lg hover:bg-slate-700 transition text-sm font-semibold">
                Contact Vendor
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
