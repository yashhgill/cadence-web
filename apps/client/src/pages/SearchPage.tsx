import React, { useState } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const VENDORS = [
  { id: '1', name: 'Grand Ballroom KL', category: 'Venue', rating: 4.9, price: 5000, verified: true, image: '🏰' },
  { id: '2', name: 'Bloom & Co Florals', category: 'Decoration', rating: 4.8, price: 2000, verified: true, image: '🌸' },
  { id: '3', name: 'Savory Kitchen', category: 'Catering', rating: 4.7, price: 3500, verified: true, image: '🍽️' },
  { id: '4', name: 'Lens & Light', category: 'Photography', rating: 4.9, price: 4000, verified: true, image: '📷' },
  { id: '5', name: 'Elite Entertainment', category: 'Entertainment', rating: 4.6, price: 3000, verified: true, image: '🎭' },
  { id: '6', name: 'Dream Decor Studio', category: 'Decoration', rating: 4.8, price: 2500, verified: true, image: '✨' },
];

const CATEGORIES = ['All', 'Venue', 'Catering', 'Photography', 'Decoration', 'Entertainment'];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(5000);

  const filteredVendors = VENDORS.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
    const matchesPrice = vendor.price <= priceRange;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen">
      {/* Search Header */}
      <div className="bg-slate-800 bg-opacity-50 py-8 sticky top-16 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search vendors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400"
              />
            </div>
            <button className="px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-white flex items-center gap-2">
              <Filter size={20} />
              Filter
            </button>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Price Range */}
          <div className="mt-4">
            <label className="block text-sm text-slate-400 mb-2">Max Price: RM {priceRange.toLocaleString()}</label>
            <input
              type="range"
              min="0"
              max="10000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-slate-400 mb-6">Found {filteredVendors.length} vendors</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map(vendor => (
            <Link key={vendor.id} to={`/vendors/${vendor.id}`}>
              <div className="card hover:border-blue-500 transition cursor-pointer">
                <div className="text-6xl mb-4 text-center">{vendor.image}</div>
                
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{vendor.name}</h3>
                    <p className="text-sm text-slate-400">{vendor.category}</p>
                  </div>
                  {vendor.verified && <span className="text-green-500 text-sm font-semibold">✓ Verified</span>}
                </div>

                <div className="flex justify-between items-center mb-4 pt-4 border-t border-slate-700">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm text-white font-semibold">{vendor.rating}</span>
                  </div>
                  <span className="text-xl font-bold text-blue-500">RM {vendor.price.toLocaleString()}</span>
                </div>

                <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
                  View Details
                </button>
              </div>
            </Link>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No vendors found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
