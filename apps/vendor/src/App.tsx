import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VendorNavbar from './components/Navbar';
import VendorFooter from './components/Footer';
import VendorDashboard from './pages/Dashboard';
import VendorBookings from './pages/Bookings';
import VendorEarnings from './pages/Earnings';
import VendorServices from './pages/Services';
import VendorProfile from './pages/Profile';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col">
        <VendorNavbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<VendorDashboard />} />
            <Route path="/bookings" element={<VendorBookings />} />
            <Route path="/earnings" element={<VendorEarnings />} />
            <Route path="/services" element={<VendorServices />} />
            <Route path="/profile" element={<VendorProfile />} />
          </Routes>
        </main>
        <VendorFooter />
      </div>
    </BrowserRouter>
  );
}
