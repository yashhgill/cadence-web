import React from 'react';

export default function VendorServices() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">My Services</h1>
      
      <div className="space-y-4 mb-8">
        {[
          { name: 'Full-Day Rental', hours: '18 hours', price: 'RM 5,000', active: true },
          { name: 'Half-Day Package', hours: '7 hours', price: 'RM 3,000', active: true },
          { name: 'Setup Only', hours: '3 hours', price: 'RM 1,500', active: true },
        ].map((service, i) => (
          <div key={i} className="card flex justify-between items-center">
            <div>
              <p className="font-semibold text-white text-lg">{service.name}</p>
              <p className="text-slate-400 text-sm">{service.hours}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-white">{service.price}</p>
              <span className={`text-sm font-semibold ${service.active ? 'text-green-500' : 'text-red-500'}`}>
                {service.active ? '● Active' : '● Inactive'}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white transition font-semibold">
        Add New Service
      </button>
    </div>
  );
}
