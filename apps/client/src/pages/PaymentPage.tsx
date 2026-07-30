import React from 'react';

export default function PaymentPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Payment</h1>
      <div className="card">
        <h2 className="text-2xl font-bold text-white mb-6">Booking Summary</h2>
        <div className="space-y-4 mb-6 pb-6 border-b border-slate-700">
          <div className="flex justify-between text-white">
            <span>Event Date</span>
            <span>December 15, 2026</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Guests</span>
            <span>200</span>
          </div>
          <div className="flex justify-between text-white">
            <span>Deposit (30%)</span>
            <span className="text-lg font-bold">RM 1,500</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-4">Card Details</h3>
        <div className="space-y-4 mb-6">
          <input type="text" placeholder="Card Number" className="w-full" />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="MM/YY" className="w-full" />
            <input type="text" placeholder="CVC" className="w-full" />
          </div>
        </div>

        <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
          Pay RM 1,500
        </button>
      </div>
    </div>
  );
}
