import React from 'react';
import { Settings as SettingsIcon, Shield, Globe, Info } from 'lucide-react';

export default function Settings({ lang, onLangChange }) {
  const isTamil = lang === 'ta';
  return (
    <div className="p-4 md:p-6 pb-24 md:pb-6 animate-fade-in max-w-lg">
      <div className="mb-5">
        <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
          {isTamil ? 'அமைப்புகள்' : 'Settings'}
        </h1>
      </div>

      <div className="space-y-4">
        {/* Language */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-4">
            <Globe size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">Language / மொழி</h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onLangChange('en')}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all ${lang === 'en' ? 'bg-blue-700 text-white shadow-md' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              English
            </button>
            <button
              onClick={() => onLangChange('ta')}
              className={`flex-1 py-3 rounded-xl font-semibold text-sm font-tamil transition-all ${lang === 'ta' ? 'bg-blue-700 text-white shadow-md' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              தமிழ்
            </button>
          </div>
        </div>

        {/* Retailer Profile */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">Retailer Profile</h2>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">Business Name</span>
              <span className="font-semibold text-slate-800">Kumar Stores</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500">GSTIN</span>
              <span className="font-mono text-slate-700">33AAAAA0000A1Z5</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-500">Location</span>
              <span className="text-slate-700">Chennai, Tamil Nadu</span>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">Security</h2>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center py-2 border-b border-slate-100">
              <span className="text-slate-500">Data Storage</span>
              <span className="text-green-700 font-medium bg-green-50 px-2.5 py-1 rounded-full text-xs">Local (Browser)</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-500">Prototype Mode</span>
              <span className="text-amber-700 font-medium bg-amber-50 px-2.5 py-1 rounded-full text-xs">Active</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
          <Info size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 text-sm mb-1">Prototype Notice</p>
            <p className="text-amber-700 text-xs leading-relaxed">
              This prototype does not perform real Aadhaar authentication or government e-stamping.
              Production deployment would use authorized service providers and applicable regulatory infrastructure.
            </p>
          </div>
        </div>

        <p className="text-center text-slate-400 text-xs">Secure-Sign v1.0 · MSME Competition Prototype</p>
      </div>
    </div>
  );
}
