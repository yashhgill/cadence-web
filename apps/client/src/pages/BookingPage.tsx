import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BookingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    eventDate: '',
    guestCount: '',
    budget: '',
    location: '',
    notes: '',
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/booking/new/payment');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Create Booking</h1>

      {/* Progress */}
      <div className="flex gap-4 mb-8">
        {[1, 2, 3].map(s => (
          <div key={s} className={`flex-1 h-2 rounded-full ${s <= step ? 'bg-blue-500' : 'bg-slate-700'}`} />
        ))}
      </div>

      <div className="card mb-8">
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Event Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-white mb-2">Event Type</label>
                <select className="w-full">
                  <option>Wedding</option>
                  <option>Corporate Event</option>
                  <option>Birthday Party</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-white mb-2">Event Date</label>
                <input type="date" className="w-full" />
              </div>
              <div>
                <label className="block text-white mb-2">Number of Guests</label>
                <input type="number" placeholder="e.g., 200" className="w-full" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Budget & Location</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-white mb-2">Budget (RM)</label>
                <input type="number" placeholder="e.g., 15000" className="w-full" />
              </div>
              <div>
                <label className="block text-white mb-2">Location</label>
                <input type="text" placeholder="City or area" className="w-full" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Additional Notes</h2>
            <textarea
              placeholder="Tell vendors about your event..."
              className="w-full h-32"
            />
          </div>
        )}

        <div className="flex gap-4 mt-8 pt-6 border-t border-slate-700">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="flex-1 py-3 border border-slate-600 text-white rounded-lg hover:bg-slate-700 transition disabled:opacity-50"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            {step === 3 ? 'Continue to Payment' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
