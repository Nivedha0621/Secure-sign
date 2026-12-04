import React, { useState } from 'react';
import { ChevronRight, AlertCircle, Shield } from 'lucide-react';
import { t } from '../translations';

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return dateStr; }
}

export default function CustomerReview({ lang, agreement, onNavigate }) {
  const [agreed, setAgreed] = useState(false);
  const [showError, setShowError] = useState(false);
  const isTamil = agreement?.language === 'ta' || lang === 'ta';

  if (!agreement) {
    return <div className="p-6 text-center text-slate-500">No agreement to review.</div>;
  }

  const handleContinue = () => {
    if (!agreed) { setShowError(true); return; }
    onNavigate('identityVerification');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-lg">
        {/* Brand */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield size={22} className="text-blue-700" />
            <span className="font-bold text-slate-800 text-lg">Secure-Sign</span>
          </div>
          <h1 className={`text-xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
            {t(lang, 'reviewTitle')}
          </h1>
          <p className={`text-slate-500 text-sm mt-1 ${isTamil ? 'font-tamil' : ''}`}>
            {t(lang, 'reviewSubtitle')}
          </p>
        </div>

        {/* Agreement card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-5">
          <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-5 py-4 text-white">
            <p className="text-blue-300 text-xs uppercase tracking-widest mb-1">Secure-Sign</p>
            <p className={`font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
              {isTamil ? 'கடன் ஒப்பந்தம்' : 'Credit Agreement'}
            </p>
            <p className="font-mono text-sm text-blue-300 mt-0.5">{agreement.id}</p>
          </div>

          <div className="p-5 space-y-3">
            {[
              { label: isTamil ? 'வாடிக்கையாளர்' : 'Customer', value: agreement.customerName },
              { label: isTamil ? 'கடன் தொகை' : 'Credit Amount', value: `₹${Number(agreement.amount).toLocaleString('en-IN')}`, bold: true, highlight: true },
              { label: isTamil ? 'நோக்கம்' : 'Purpose', value: agreement.purpose },
              { label: isTamil ? 'திருப்பிச் செலுத்தும் தேதி' : 'Repayment By', value: formatDate(agreement.dueDate), bold: true },
              { label: isTamil ? 'வட்டி' : 'Interest', value: `${agreement.interest}%` },
            ].map(({ label, value, bold, highlight }) => (
              <div key={label} className={`flex items-start justify-between py-2.5 border-b border-slate-100 last:border-0 ${highlight ? 'bg-blue-50 -mx-5 px-5 rounded-lg' : ''}`}>
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{label}</span>
                <span className={`text-sm text-right ${bold ? 'font-bold text-blue-700' : 'font-medium text-slate-800'} ${isTamil ? 'font-tamil' : ''}`}>{value}</span>
              </div>
            ))}

            <div className="pt-2">
              <p className={`text-slate-500 text-xs font-semibold mb-2 ${isTamil ? 'font-tamil' : ''}`}>
                {isTamil ? 'நிபந்தனைகள்' : 'Terms'}
              </p>
              <p className={`text-slate-600 text-sm leading-relaxed ${isTamil ? 'font-tamil' : ''}`}>
                {isTamil ? t('ta', 'termsText') : t('en', 'termsText')}
              </p>
            </div>
          </div>
        </div>

        {/* Consent */}
        <div
          className={`bg-white rounded-2xl border-2 p-4 mb-4 cursor-pointer transition-all ${agreed ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-blue-300'}`}
          onClick={() => { setAgreed(a => !a); setShowError(false); }}
        >
          <div className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${agreed ? 'border-green-500 bg-green-500' : 'border-slate-300'}`}>
              {agreed && <span className="text-white text-xs font-bold">✓</span>}
            </div>
            <p className={`text-sm text-slate-700 leading-relaxed ${isTamil ? 'font-tamil' : ''}`}>
              {t(lang, 'iHaveRead')}
            </p>
          </div>
        </div>

        {showError && (
          <div className="flex items-center gap-2 text-red-600 text-sm mb-4 bg-red-50 p-3 rounded-xl">
            <AlertCircle size={16} />
            <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'mustAgree')}</span>
          </div>
        )}

        <button
          onClick={handleContinue}
          className={`w-full flex items-center justify-center gap-2 font-semibold py-3.5 rounded-xl transition-all shadow-md ${
            agreed
              ? 'bg-gradient-to-r from-blue-700 to-blue-600 text-white hover:from-blue-600 hover:to-blue-500'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'continueToVerify')}</span>
          <ChevronRight size={18} />
        </button>

        <p className="text-center text-slate-400 text-xs mt-4">
          Prototype · No real data is stored
        </p>
      </div>
    </div>
  );
}
