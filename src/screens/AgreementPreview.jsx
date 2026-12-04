import React, { useState } from 'react';
import { FileText, Globe, ChevronRight, Sparkles, Send } from 'lucide-react';
import { t } from '../translations';

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch { return dateStr; }
}

function formatDateTa(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('ta-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch { return dateStr; }
}

const TAMIL_AGREEMENT = (a) => `
${a.retailerName} மற்றும் ${a.customerName} இடையே கடன் ஒப்பந்தம்.

ஒப்பந்த எண்: ${a.id}
தேதி: ${formatDateTa(a.createdAt || new Date().toISOString())}

வர்த்தகர்: ${a.retailerName}
வாடிக்கையாளர்: ${a.customerName}
மொபைல்: ${a.customerMobile}
கடன் தொகை: ₹${Number(a.amount).toLocaleString('en-IN')}
நோக்கம்: ${a.purpose}
திருப்பிச் செலுத்தும் தேதி: ${formatDateTa(a.dueDate)}
வட்டி: ${a.interest}%

நிபந்தனைகள்:
நிர்ணயிக்கப்பட்ட திருப்பிச் செலுத்தும் தேதிக்கு முன்பு அல்லது அன்று முழு கடன் தொகையை திருப்பி செலுத்த வாடிக்கையாளர் ஒப்புக்கொள்கிறார். திருப்பி செலுத்தத் தவறினால் பொருந்தக்கூடிய சட்டங்களின்படி சட்ட நடவடிக்கை எடுக்கப்படலாம்.
`;

const ENGLISH_AGREEMENT = (a) => `
CREDIT AGREEMENT between ${a.retailerName} and ${a.customerName}.

Agreement ID: ${a.id}
Date: ${formatDate(a.createdAt || new Date().toISOString())}

Retailer: ${a.retailerName}
Customer: ${a.customerName}
Mobile: ${a.customerMobile}
Credit Amount: ₹${Number(a.amount).toLocaleString('en-IN')}
Purpose: ${a.purpose}
Repayment Date: ${formatDate(a.dueDate)}
Interest: ${a.interest}%

Terms & Conditions:
The customer agrees to repay the full credit amount on or before the specified repayment date. Failure to repay may result in legal action as per applicable laws.
`;

export default function AgreementPreview({ lang, agreement, onNavigate }) {
  const [viewLang, setViewLang] = useState(agreement?.language || lang);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  if (!agreement) {
    return (
      <div className="p-6 text-center text-slate-500 animate-fade-in">
        No agreement found. <button onClick={() => onNavigate('createCredit')} className="text-blue-700 underline">Create one</button>
      </div>
    );
  }

  const isTamil = viewLang === 'ta';
  const dueFormatted = isTamil ? formatDateTa(agreement.dueDate) : formatDate(agreement.dueDate);
  const aiExplanation = isTamil
    ? `${agreement.customerName} ₹${Number(agreement.amount).toLocaleString('en-IN')} தொகையை ${dueFormatted} அல்லது அதற்கு முன் திருப்பி செலுத்த வேண்டும். வட்டி இல்லை.`
    : `${agreement.customerName} must repay ₹${Number(agreement.amount).toLocaleString('en-IN')} on or before ${dueFormatted}. ${agreement.interest === 0 ? 'No interest is charged.' : `Interest: ${agreement.interest}%.`}`;

  const handleSend = async () => {
    setSending(true);
    await new Promise(r => setTimeout(r, 800));
    setSending(false);
    setSent(true);
  };

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto pb-24 md:pb-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
            {isTamil ? 'கடன் ஒப்பந்தம்' : 'CREDIT AGREEMENT'}
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Generated · AI-Assisted Draft</p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
          <button
            onClick={() => setViewLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${viewLang === 'en' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t(lang, 'englishToggle')}
          </button>
          <button
            onClick={() => setViewLang('ta')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-tamil transition-all ${viewLang === 'ta' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {t(lang, 'tamilToggle')}
          </button>
        </div>
      </div>

      {/* Agreement card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-5">
        {/* Watermark header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-300 text-xs uppercase tracking-widest mb-0.5">Secure-Sign</p>
              <p className={`font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
                {isTamil ? 'கடன் ஒப்பந்தம்' : 'Credit Agreement'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-blue-300 text-xs">Agreement ID</p>
              <p className="font-mono font-bold text-sm">{agreement.id}</p>
            </div>
          </div>
        </div>

        {/* Fields */}
        <div className="p-5 space-y-3">
          {[
            { label: isTamil ? 'வர்த்தகர்' : 'Retailer', value: agreement.retailerName },
            { label: isTamil ? 'வாடிக்கையாளர்' : 'Customer', value: agreement.customerName },
            { label: isTamil ? 'மொபைல்' : 'Mobile', value: `+91 ${agreement.customerMobile}` },
            { label: isTamil ? 'கடன் தொகை' : 'Credit Amount', value: `₹${Number(agreement.amount).toLocaleString('en-IN')}`, bold: true },
            { label: isTamil ? 'நோக்கம்' : 'Purpose', value: agreement.purpose },
            { label: isTamil ? 'திருப்பிச் செலுத்தும் தேதி' : 'Repayment Date', value: dueFormatted, bold: true },
            { label: isTamil ? 'வட்டி' : 'Interest', value: `${agreement.interest}%` },
          ].map(({ label, value, bold }) => (
            <div key={label} className="flex items-start justify-between py-2 border-b border-slate-100 last:border-0">
              <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{label}</span>
              <span className={`text-slate-800 text-sm text-right max-w-xs ${bold ? 'font-bold text-blue-700' : 'font-medium'} ${isTamil && bold ? 'font-tamil' : ''}`}>{value}</span>
            </div>
          ))}

          <div className="pt-2">
            <p className={`text-slate-500 text-xs font-semibold uppercase tracking-wide mb-2 ${isTamil ? 'font-tamil normal-case' : ''}`}>
              {isTamil ? 'நிபந்தனைகள்' : 'Terms & Conditions'}
            </p>
            <p className={`text-slate-600 text-sm leading-relaxed ${isTamil ? 'font-tamil' : ''}`}>
              {isTamil ? t('ta', 'termsText') : t('en', 'termsText')}
            </p>
          </div>
        </div>
      </div>

      {/* AI Explanation box */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={16} className="text-amber-600" />
          <span className={`font-semibold text-amber-800 text-sm ${isTamil ? 'font-tamil' : ''}`}>
            {t(lang, 'aiExplanation')}
          </span>
        </div>
        <p className={`text-amber-800 text-sm leading-relaxed ${isTamil ? 'font-tamil' : ''}`}>
          {aiExplanation}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleSend}
          disabled={sending || sent}
          className="flex-1 flex items-center justify-center gap-2 border border-blue-200 text-blue-700 hover:bg-blue-50 font-semibold py-3 px-5 rounded-xl transition-all disabled:opacity-70"
        >
          <Send size={16} />
          {sent ? '✓ Sent to Customer' : sending ? 'Sending...' : t(lang, 'sendToCustomer')}
        </button>
        <button
          onClick={() => onNavigate('customerReview')}
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white font-semibold py-3 px-5 rounded-xl transition-all shadow-md"
        >
          {t(lang, 'continueVerification')} <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
