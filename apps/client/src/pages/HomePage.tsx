import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Shield, Zap, Users, ArrowRight, Star } from 'lucide-react';

const MOCK_VENDORS = [
  {
    id: '1',
    name: 'Grand Ballroom KL',
    category: 'Venue',
    rating: 4.9,
    price: 5000,
    image: '🏰',
  },
  {
    id: '2',
    name: 'Bloom & Co Florals',
    category: 'Decoration',
    rating: 4.8,
    price: 2000,
    image: '🌸',
  },
  {
    id: '3',
    name: 'Savory Kitchen',
    category: 'Catering',
    rating: 4.7,
    price: 3500,
    image: '🍽️',
  },
  {
    id: '4',
    name: 'Lens & Light',
    category: 'Photography',
    rating: 4.9,
    price: 4000,
    image: '📷',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Book Perfect Event Vendors
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            Find and book verified venues, caterers, photographers, and more for your special event
          </p>
          
          {/* Search Bar */}
          <div className="flex gap-2 mb-12">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search venues, catering, photography..."
                className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
            <Link to="/search" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
              Search
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/search" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center gap-2">
              Browse Vendors <ArrowRight size={20} />
            </Link>
            <button className="px-8 py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition font-semibold">
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-800 bg-opacity-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Why Choose Cadence?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Verified Vendors',
                description: 'All vendors are verified professionals with proven track records',
              },
              {
                icon: Zap,
                title: 'Fast Booking',
                description: 'Book venues and services in minutes with secure payment processing',
              },
              {
                icon: Users,
                title: 'Real Reviews',
                description: 'Read honest reviews from real customers who have booked before',
              },
            ].map((feature, i) => (
              <div key={i} className="card text-center">
                <feature.icon size={40} className="mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-white">Featured Vendors</h2>
            <Link to="/search" className="text-blue-500 hover:text-blue-400 flex items-center gap-2">
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_VENDORS.map((vendor) => (
              <Link key={vendor.id} to={`/vendors/${vendor.id}`}>
                <div className="card hover:border-blue-500 transition cursor-pointer h-full">
                  <div className="text-5xl mb-4 text-center">{vendor.image}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{vendor.name}</h3>
                  <p className="text-sm text-slate-400 mb-3">{vendor.category}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-1">
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-sm text-white">{vendor.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-blue-500">RM {vendor.price}</span>
                  </div>

                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
                    View Details
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-800 bg-opacity-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Vendors' },
              { value: '10k+', label: 'Bookings' },
              { value: '4.9★', label: 'Avg Rating' },
              { value: '50k+', label: 'Happy Customers' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-3xl font-bold text-blue-500 mb-2">{stat.value}</p>
                <p className="text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Plan Your Event?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Start browsing vendors and book your perfect event today
          </p>
          <Link to="/search" className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg">
            Browse Vendors Now
          </Link>
        </div>
      </section>
    </div>
  );
}
