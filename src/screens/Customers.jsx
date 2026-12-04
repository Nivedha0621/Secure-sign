import React from 'react';
import { Users, Phone, CreditCard } from 'lucide-react';
import { getAgreements } from '../data';

const CUSTOMERS = [
  { name: 'Ravi Kumar', mobile: '9876543210', totalCredit: 20000, agreements: 1 },
  { name: 'Meena Devi', mobile: '9123456780', totalCredit: 8500, agreements: 1 },
  { name: 'Suresh Babu', mobile: '9988776655', totalCredit: 5000, agreements: 1 },
  { name: 'Lakshmi S', mobile: '9012345678', totalCredit: 12000, agreements: 1 },
];

export default function Customers({ lang }) {
  const isTamil = lang === 'ta';
  return (
    <div className="p-4 md:p-6 pb-24 md:pb-6 animate-fade-in">
      <div className="mb-5">
        <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
          {isTamil ? 'வாடிக்கையாளர்கள்' : 'Customers'}
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">{CUSTOMERS.length} registered customers</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        {CUSTOMERS.map((c) => (
          <div key={c.name} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 card-hover">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {c.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-slate-800">{c.name}</h3>
                <p className="text-slate-400 text-xs flex items-center gap-1">
                  <Phone size={10} /> {c.mobile}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-blue-600 text-xs mb-0.5">{isTamil ? 'மொத்த கடன்' : 'Total Credit'}</p>
                <p className="font-bold text-blue-800">₹{c.totalCredit.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-slate-500 text-xs mb-0.5">{isTamil ? 'ஒப்பந்தங்கள்' : 'Agreements'}</p>
                <p className="font-bold text-slate-800">{c.agreements}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
