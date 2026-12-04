import React, { useState, useRef } from 'react';
import { Mic, MicOff, Loader2, Sparkles, AlertCircle, ChevronRight } from 'lucide-react';
import { t } from '../translations';
import { saveAgreement, generateAgreementId, appendAuditLog } from '../data';

const DEMO_DATA = {
  customerName: 'Ravi Kumar',
  customerMobile: '9876543210',
  amount: '20000',
  purpose: 'Grocery purchase',
  dueDate: '2026-08-30',
  interest: '0',
  language: 'ta',
};

function extractFromSpeech(text) {
  const lower = text.toLowerCase();
  const result = { ...DEMO_DATA };

  // Simple name extraction
  const nameMatch = lower.match(/(?:give|to|for)\s+([a-z]+\s+[a-z]+)/i)
    || lower.match(/([a-z]+(?:\s+[a-z]+)?)-ku/i)
    || lower.match(/([a-z]+(?:\s+[a-z]+)?)\s+(?:ku|க்கு)/i);
  if (nameMatch) result.customerName = nameMatch[1].trim();

  // Amount extraction
  const amountMap = {
    'twenty thousand': 20000, 'irubathayiram': 20000, 'irubathi': 20000,
    'ten thousand': 10000, 'pathinaayiram': 10000,
    'five thousand': 5000, 'aynayiram': 5000,
  };
  for (const [word, val] of Object.entries(amountMap)) {
    if (lower.includes(word)) { result.amount = String(val); break; }
  }
  const numMatch = lower.match(/(\d+(?:,\d+)?)\s*(?:rupees?|rs\.?|₹)?/);
  if (numMatch) result.amount = numMatch[1].replace(',', '');

  // Date extraction
  const months = {
    january: '01', february: '02', march: '03', april: '04',
    may: '05', june: '06', july: '07', august: '08',
    september: '09', october: '10', november: '11', december: '12',
  };
  for (const [name, num] of Object.entries(months)) {
    if (lower.includes(name)) {
      const dayMatch = lower.match(/(\d+)(?:st|nd|rd|th)?\s+(?:of\s+)?\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|\w+)/);
      const day = dayMatch ? dayMatch[1].padStart(2, '0') : '30';
      result.dueDate = `2026-${num}-${day}`;
      break;
    }
  }

  return result;
}

export default function CreateCredit({ lang, onNavigate, onDraftCreated }) {
  const [form, setForm] = useState({
    customerName: '',
    customerMobile: '',
    amount: '',
    purpose: '',
    dueDate: '',
    interest: '0',
    language: lang,
  });
  const [errors, setErrors] = useState({});
  const [listening, setListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [generating, setGenerating] = useState(false);
  const recognitionRef = useRef(null);

  const update = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
  };

  const fillDemo = () => {
    setForm({ ...DEMO_DATA });
    setVoiceText('');
  };

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(t(lang, 'speechNotSupported'));
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => setListening(true);
    recognition.onerror = (e) => {
      setListening(false);
      setVoiceError(`Speech error: ${e.error}. Try the demo fill button.`);
    };
    recognition.onend = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceText(transcript);
      const extracted = extractFromSpeech(transcript);
      setForm(extracted);
    };
    recognition.start();
  };

  const stopVoice = () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    setListening(false);
  };

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Required';
    if (!form.customerMobile.match(/^\d{10}$/)) e.customerMobile = 'Enter a valid 10-digit number';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount';
    if (!form.purpose.trim()) e.purpose = 'Required';
    if (!form.dueDate) e.dueDate = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleGenerate = async () => {
    if (!validate()) return;
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    const id = generateAgreementId();
    const draft = {
      id,
      retailerName: 'Kumar Stores',
      customerName: form.customerName,
      customerMobile: form.customerMobile,
      amount: Number(form.amount),
      purpose: form.purpose,
      dueDate: form.dueDate,
      interest: Number(form.interest || 0),
      language: form.language,
      identityVerified: false,
      signed: false,
      stamped: false,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      signatureId: null,
      stampRef: null,
      hash: null,
    };
    saveAgreement(draft);
    appendAuditLog(id, 'Agreement Created');
    setGenerating(false);
    onDraftCreated(draft);
    onNavigate('agreementPreview');
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border ${errors[field] ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'} text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-400`;

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto pb-24 md:pb-6 animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className={`text-2xl font-bold text-slate-800 ${lang === 'ta' ? 'font-tamil' : ''}`}>
          {t(lang, 'createCreditTitle')}
        </h1>
        <p className="text-slate-500 text-sm mt-1">Fill in the details or use voice input below.</p>
      </div>

      {/* Voice input card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${listening ? 'bg-red-500 animate-pulse' : 'bg-blue-600'}`}>
            {listening ? <MicOff size={18} className="text-white" /> : <Mic size={18} className="text-white" />}
          </div>
          <div>
            <p className={`font-semibold text-slate-800 text-sm ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {listening ? t(lang, 'listening') : t(lang, 'voiceInput')}
            </p>
            <p className={`text-slate-500 text-xs ${lang === 'ta' ? 'font-tamil' : ''}`}>{t(lang, 'voiceHint')}</p>
          </div>
        </div>
        {voiceText && (
          <div className="mb-3 p-2 bg-white rounded-lg border border-blue-200 text-slate-700 text-sm italic">
            "{voiceText}"
          </div>
        )}
        {voiceError && (
          <div className="mb-3 flex items-center gap-2 text-amber-700 text-xs bg-amber-50 p-2 rounded-lg">
            <AlertCircle size={14} />
            <span>{voiceError}</span>
          </div>
        )}
        <div className="flex gap-2">
          <button
            onClick={listening ? stopVoice : startVoice}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${listening ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
          >
            {listening ? <><MicOff size={15} /> Stop</> : <><Mic size={15} /> {t(lang, 'speakInstead')}</>}
          </button>
          <button
            onClick={fillDemo}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 transition-all"
          >
            <Sparkles size={15} />
            {t(lang, 'fillWithDemo')}
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'customerName')} *
            </label>
            <input
              className={inputClass('customerName')}
              value={form.customerName}
              onChange={e => update('customerName', e.target.value)}
              placeholder="e.g. Ravi Kumar"
            />
            {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>}
          </div>
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'mobileNumber')} *
            </label>
            <input
              className={inputClass('customerMobile')}
              value={form.customerMobile}
              onChange={e => update('customerMobile', e.target.value)}
              placeholder="10-digit mobile number"
              maxLength={10}
            />
            {errors.customerMobile && <p className="text-red-500 text-xs mt-1">{errors.customerMobile}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'creditAmount')} *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">₹</span>
              <input
                className={`${inputClass('amount')} pl-8`}
                value={form.amount}
                onChange={e => update('amount', e.target.value)}
                placeholder="20000"
                type="number"
              />
            </div>
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
          </div>
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'interest')}
            </label>
            <div className="relative">
              <input
                className={`${inputClass('interest')} pr-8`}
                value={form.interest}
                onChange={e => update('interest', e.target.value)}
                placeholder="0"
                type="number"
                min="0"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">%</span>
            </div>
          </div>
        </div>

        <div>
          <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
            {t(lang, 'purpose')} *
          </label>
          <input
            className={inputClass('purpose')}
            value={form.purpose}
            onChange={e => update('purpose', e.target.value)}
            placeholder="e.g. Grocery purchase, Medicine, School fees..."
          />
          {errors.purpose && <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'repaymentDate')} *
            </label>
            <input
              className={inputClass('dueDate')}
              type="date"
              value={form.dueDate}
              onChange={e => update('dueDate', e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>}
          </div>
          <div>
            <label className={`block text-xs font-semibold text-slate-600 mb-1.5 ${lang === 'ta' ? 'font-tamil' : ''}`}>
              {t(lang, 'language')}
            </label>
            <select
              className={inputClass('language')}
              value={form.language}
              onChange={e => update('language', e.target.value)}
            >
              <option value="en">English</option>
              <option value="ta">தமிழ்</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed mt-2"
        >
          {generating ? (
            <><Loader2 size={18} className="animate-spin" /> Generating Agreement...</>
          ) : (
            <><Sparkles size={18} /> {t(lang, 'generateAgreement')} <ChevronRight size={18} /></>
          )}
        </button>
      </div>
    </div>
  );
}
