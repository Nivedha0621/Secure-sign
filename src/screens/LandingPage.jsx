import React from 'react';
import { Shield, Globe } from 'lucide-react';
import { t } from '../translations';

export default function LandingPage({ onRoleSelect, lang, onLangChange }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col">
      {/* Background decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full opacity-10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500 rounded-full opacity-10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-800 rounded-full opacity-5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <Shield className="text-blue-400" size={28} />
          <span className="text-white font-bold text-xl tracking-tight">Secure-Sign</span>
        </div>
        <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
          <Globe size={14} className="text-white/70" />
          <button
            onClick={() => onLangChange('en')}
            className={`text-sm px-2 py-0.5 rounded-full transition-all ${lang === 'en' ? 'bg-white text-slate-900 font-semibold' : 'text-white/70 hover:text-white'}`}
          >
            English
          </button>
          <span className="text-white/30">|</span>
          <button
            onClick={() => onLangChange('ta')}
            className={`text-sm px-2 py-0.5 rounded-full transition-all font-tamil ${lang === 'ta' ? 'bg-white text-slate-900 font-semibold' : 'text-white/70 hover:text-white'}`}
          >
            தமிழ்
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center animate-fade-in">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-blue-300 text-sm font-medium">Vernacular · Voice-first · Secure</span>
        </div>

        {/* Logo */}
        <div className="mb-4 flex items-center justify-center gap-3">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/30">
            <Shield className="text-white" size={34} />
          </div>
        </div>

        <h1 className={`text-5xl md:text-6xl font-extrabold text-white mb-3 tracking-tight ${lang === 'ta' ? 'font-tamil' : ''}`}>
          Secure-Sign
        </h1>

        <p className={`text-xl md:text-2xl text-blue-300 font-medium mb-3 ${lang === 'ta' ? 'font-tamil' : ''}`}>
          {t(lang, 'tagline')}
        </p>

        <p className={`text-slate-400 text-base md:text-lg max-w-md mb-10 ${lang === 'ta' ? 'font-tamil' : ''}`}>
          {t(lang, 'subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
          <button
            onClick={() => onRoleSelect('retailer')}
            className={`flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg shadow-blue-700/30 transition-all hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0 ${lang === 'ta' ? 'font-tamil' : ''}`}
          >
            {t(lang, 'imRetailer')}
          </button>
          <button
            onClick={() => onRoleSelect('customer')}
            className={`flex-1 bg-white/10 border border-white/20 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl transition-all hover:-translate-y-0.5 active:translate-y-0 ${lang === 'ta' ? 'font-tamil' : ''}`}
          >
            {t(lang, 'imCustomer')}
          </button>
        </div>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 max-w-lg">
          {[
            { label: 'Voice-Enabled', icon: '🎙️' },
            { label: 'AI-Assisted', icon: '🤖' },
            { label: 'eSign Ready', icon: '✍️' },
            { label: 'eStamp Ready', icon: '🔏' },
            { label: 'Tamper-Proof', icon: '🔒' },
            { label: 'Vernacular', icon: '🇮🇳' },
          ].map((f) => (
            <span key={f.label} className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-slate-400 text-xs">
              <span>{f.icon}</span>
              {f.label}
            </span>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-slate-600 text-xs">
        Secure-Sign · Prototype for MSME Competition · No real Aadhaar or legal data is used
      </footer>
    </div>
  );
}
