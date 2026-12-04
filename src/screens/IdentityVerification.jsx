import React, { useState } from 'react';
import { ShieldCheck, Loader2, ChevronRight, AlertCircle, Info } from 'lucide-react';
import { t } from '../translations';
import { saveAgreement, appendAuditLog } from '../data';

export default function IdentityVerification({ lang, agreement, onNavigate, onAgreementUpdate }) {
  const [state, setState] = useState('idle'); // idle | verifying | done
  const isTamil = lang === 'ta';

  const maskedMobile = agreement?.customerMobile
    ? `******${agreement.customerMobile.slice(-4)}`
    : '------';

  const handleSimulate = async () => {
    setState('verifying');
    await new Promise(r => setTimeout(r, 2200));
    const updated = { ...agreement, identityVerified: true };
    saveAgreement(updated);
    appendAuditLog(agreement.id, 'Customer Verified');
    onAgreementUpdate(updated);
    setState('done');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md">
        {/* Prototype badge */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wide">
            🔒 {t(lang, 'prototypeLabel')}
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5 text-white">
            <div className="flex items-center gap-3 mb-1">
              <ShieldCheck size={22} className="text-blue-400" />
              <h1 className={`font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
                {t(lang, 'identityVerification')}
              </h1>
            </div>
            <p className="text-slate-400 text-sm">{agreement?.id}</p>
          </div>

          <div className="p-6 space-y-5">
            {/* Customer info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'customer')}
                </span>
                <span className="font-semibold text-slate-800">{agreement?.customerName}</span>
              </div>
              <div className="flex items-center justify-between py-2.5 border-b border-slate-100">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'maskedMobile')}
                </span>
                <span className="font-mono font-semibold text-slate-800">{maskedMobile}</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'verificationMethod')}
                </span>
                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-blue-200">
                  <ShieldCheck size={12} />
                  <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'aadhaarMock')}</span>
                </div>
              </div>
            </div>

            {/* Verification area */}
            {state === 'idle' && (
              <button
                onClick={handleSimulate}
                className="w-full bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-600 hover:to-blue-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <ShieldCheck size={18} />
                <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'simulateVerification')}</span>
              </button>
            )}

            {state === 'verifying' && (
              <div className="flex flex-col items-center py-6 gap-3">
                {/* Animated ring */}
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 border-4 border-blue-200 rounded-full" />
                  <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck size={20} className="text-blue-600" />
                  </div>
                </div>
                <p className={`text-slate-600 font-medium animate-pulse ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'verifying')}
                </p>
                <p className="text-slate-400 text-xs text-center max-w-xs">
                  Simulating e-KYC verification flow...
                </p>
              </div>
            )}

            {state === 'done' && (
              <div className="space-y-4 animate-scale-in">
                <div className="flex flex-col items-center py-4 gap-3">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <ShieldCheck size={30} className="text-green-600" />
                  </div>
                  <div className="text-center">
                    <p className={`text-green-700 font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
                      {t(lang, 'identityVerified')}
                    </p>
                    <p className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>
                      {t(lang, 'verificationSuccess')}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('digitalSignature')}
                  className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'continueToSigning')}</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
              <Info size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-700 text-xs leading-relaxed">
                {t(lang, 'aadhaarDisclaimer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
