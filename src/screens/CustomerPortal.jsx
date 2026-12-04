import React, { useState } from 'react';
import { Shield, FileText, Eye, Search, ArrowLeft, Globe } from 'lucide-react';
import { t } from '../translations';
import { getAgreements } from '../data';

export default function CustomerPortal({ lang, onLangChange, onBack, onViewAgreement }) {
  const [mobile, setMobile] = useState('');
  const [searched, setSearched] = useState(false);
  const [results, setResults] = useState([]);
  const isTamil = lang === 'ta';

  const handleSearch = () => {
    if (!mobile.trim()) return;
    const all = getAgreements();
    const found = all.filter(a => a.customerMobile === mobile.trim());
    setResults(found);
    setSearched(true);
  };

  const handleDemo = () => {
    setMobile('9876543210');
    const all = getAgreements();
    const found = all.filter(a => a.customerMobile === '9876543210');
    setResults(found);
    setSearched(true);
  };

  const statusLabel = (a) => {
    if (a.status === 'secured' || a.status === 'completed') return { text: isTamil ? 'பாதுகாக்கப்பட்டது' : 'Secured', cls: 'bg-green-100 text-green-700' };
    if (a.signed) return { text: isTamil ? 'கையொப்பமிட்டது' : 'Signed', cls: 'bg-blue-100 text-blue-700' };
    return { text: isTamil ? 'நிலுவையில்' : 'Awaiting Signature', cls: 'bg-amber-100 text-amber-700' };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-slate-400 hover:text-slate-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-blue-700" />
            <span className="font-bold text-slate-800">Secure-Sign</span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 rounded-full px-3 py-1.5">
          <Globe size={14} className="text-slate-400" />
          <button
            onClick={() => onLangChange('en')}
            className={`text-xs px-2 py-0.5 rounded-full transition-all ${lang === 'en' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-500 hover:text-slate-700'}`}
          >EN</button>
          <span className="text-slate-300">|</span>
          <button
            onClick={() => onLangChange('ta')}
            className={`text-xs px-2 py-0.5 rounded-full transition-all font-tamil ${lang === 'ta' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-500 hover:text-slate-700'}`}
          >தமிழ்</button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-10 animate-fade-in">
        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <FileText size={26} className="text-white" />
          </div>
          <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
            {isTamil ? 'வாடிக்கையாளர் போர்டல்' : 'Customer Portal'}
          </h1>
          <p className={`text-slate-500 text-sm mt-1 ${isTamil ? 'font-tamil' : ''}`}>
            {isTamil
              ? 'உங்கள் கடன் ஒப்பந்தங்களை பார்க்க மொபைல் எண்ணை உள்ளிடவும்.'
              : 'Enter your registered mobile number to view your credit agreements.'}
          </p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 mb-5">
          <label className={`block text-xs font-semibold text-slate-600 mb-2 ${isTamil ? 'font-tamil' : ''}`}>
            {isTamil ? 'மொபைல் எண்' : 'Mobile Number'}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">+91</span>
              <input
                type="tel"
                maxLength={10}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400"
                placeholder="9876543210"
                value={mobile}
                onChange={e => { setMobile(e.target.value.replace(/\D/g, '')); setSearched(false); }}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-5 rounded-xl flex items-center gap-2 transition-colors shadow-sm"
            >
              <Search size={16} />
              <span className="hidden sm:inline">{isTamil ? 'தேடு' : 'Search'}</span>
            </button>
          </div>
          <button
            onClick={handleDemo}
            className="mt-3 text-blue-600 hover:text-blue-800 text-xs font-medium underline underline-offset-2"
          >
            {isTamil ? 'டெமோ: 9876543210 பயன்படுத்து' : 'Demo: Use 9876543210 (Ravi Kumar)'}
          </button>
        </div>

        {/* Results */}
        {searched && results.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center animate-fade-in">
            <Search size={32} className="mx-auto mb-3 text-slate-300" />
            <p className={`text-slate-500 ${isTamil ? 'font-tamil' : ''}`}>
              {isTamil ? 'ஒப்பந்தங்கள் எதுவும் கிடைக்கவில்லை.' : 'No agreements found for this number.'}
            </p>
            <p className="text-slate-400 text-xs mt-1">
              {isTamil ? 'மொபைல் எண்ணை சரிபார்க்கவும்.' : 'Please check the mobile number and try again.'}
            </p>
          </div>
        )}

        {results.length > 0 && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-slate-500 text-sm">
              {results.length} agreement{results.length > 1 ? 's' : ''} found
            </p>
            {results.map(a => {
              const st = statusLabel(a);
              return (
                <div key={a.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 card-hover">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold text-slate-800">{a.retailerName}</p>
                      <p className="text-slate-400 text-xs font-mono">{a.id}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${st.cls}`}>
                      {st.text}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-sm mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">{isTamil ? 'தொகை' : 'Amount'}</span>
                      <span className="font-bold text-blue-700">₹{Number(a.amount).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{isTamil ? 'நோக்கம்' : 'Purpose'}</span>
                      <span className="text-slate-700 font-medium">{a.purpose}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">{isTamil ? 'திருப்பிச் செலுத்தும் தேதி' : 'Due Date'}</span>
                      <span className="text-slate-700 font-medium">{a.dueDate}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onViewAgreement(a)}
                    className="w-full flex items-center justify-center gap-2 text-blue-700 border border-blue-200 hover:bg-blue-50 text-sm font-semibold py-2.5 rounded-xl transition-colors"
                  >
                    <Eye size={15} />
                    {isTamil ? 'ஒப்பந்தம் பார்க்க' : 'View Agreement'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <footer className="text-center py-4 text-slate-400 text-xs">
        Secure-Sign · Prototype · No real data is stored
      </footer>
    </div>
  );
}
