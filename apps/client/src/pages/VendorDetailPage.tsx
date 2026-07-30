import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Users, Calendar } from 'lucide-react';

export default function VendorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="text-blue-500 hover:text-blue-400 mb-8">
        ← Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="card mb-8">
            <div className="text-6xl text-center mb-6">🏰</div>
            <h1 className="text-4xl font-bold text-white mb-2">Grand Ballroom KL</h1>
            <p className="text-slate-400 mb-6">Premium Venue · Kuala Lumpur</p>
            
            <div className="flex gap-6 mb-8 pb-8 border-b border-slate-700">
              <div>
                <p className="text-slate-400 text-sm">Rating</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={20} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-white">4.9</span>
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Reviews</p>
                <p className="text-2xl font-bold text-white mt-1">124</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Capacity</p>
                <div className="flex items-center gap-1 mt-1">
                  <Users size={20} className="text-blue-500" />
                  <span className="text-2xl font-bold text-white">500</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-4">About</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                Grand Ballroom KL is a premium event venue featuring elegant architecture, modern amenities, and exceptional service. Perfect for weddings, corporate events, and celebrations.
              </p>

              <h2 className="text-2xl font-bold text-white mb-4">Features</h2>
              <ul className="space-y-2 text-slate-300">
                <li>✓ Air-conditioned ballroom</li>
                <li>✓ Professional catering services</li>
                <li>✓ On-site parking (200+ spaces)</li>
                <li>✓ High-speed WiFi</li>
                <li>✓ Professional AV equipment</li>
              </ul>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="card">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Reviews</h2>
            {[1, 2].map(i => (
              <div key={i} className="pb-6 border-b border-slate-700 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-white">John Doe</p>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={16} className="text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm">2 weeks ago</p>
                </div>
                <p className="text-slate-300">Amazing venue! Great service and perfect for our wedding.</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Card */}
        <div>
          <div className="card sticky top-24">
            <div className="mb-6 pb-6 border-b border-slate-700">
              <p className="text-slate-400 text-sm mb-2">Starting from</p>
              <p className="text-3xl font-bold text-white">RM 5,000</p>
              <p className="text-slate-400 text-sm mt-2">Full-day rental</p>
            </div>

            <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold mb-3">
              Book Now
            </button>
            <button className="w-full py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition font-semibold">
              View in AR
            </button>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <h3 className="font-semibold text-white mb-3">Contact Information</h3>
              <p className="text-slate-400 text-sm mb-2">
                📍 Kuala Lumpur, Malaysia
              </p>
              <p className="text-slate-400 text-sm">
                ✉️ info@ballroom.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
