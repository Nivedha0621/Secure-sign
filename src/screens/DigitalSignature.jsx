import React, { useState } from 'react';
import { PenLine, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { t } from '../translations';
import { saveAgreement, appendAuditLog } from '../data';

export default function DigitalSignature({ lang, agreement, onNavigate, onAgreementUpdate }) {
  const [consented, setConsented] = useState(false);
  const [state, setState] = useState('idle'); // idle | signing | done
  const [showError, setShowError] = useState(false);
  const isTamil = lang === 'ta';

  const sigId = agreement?.id ? `SIG-SS-${agreement.id.split('-')[2]}` : 'SIG-SS-000';
  const timestamp = new Date().toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  });

  const handleSign = async () => {
    if (!consented) { setShowError(true); return; }
    setState('signing');
    await new Promise(r => setTimeout(r, 1800));
    const updated = {
      ...agreement,
      signed: true,
      signatureId: sigId,
      status: 'signed',
    };
    saveAgreement(updated);
    appendAuditLog(agreement.id, 'Agreement Signed');
    onAgreementUpdate(updated);
    setState('done');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md">
        <div className="text-center mb-4">
          <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wide">
            🔏 {t(lang, 'prototypeLabel')} · Mock eSign
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-800 to-blue-900 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <PenLine size={22} className="text-blue-300" />
              <div>
                <h1 className={`font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'digitalSignature')}
                </h1>
                <p className="text-blue-300 text-sm mt-0.5">{agreement?.id}</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Info */}
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{t(lang, 'agreement')}</span>
                <span className="font-mono text-slate-800 text-sm font-medium">{agreement?.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{t(lang, 'customer')}</span>
                <span className="font-semibold text-slate-800">{agreement?.customerName}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500 text-sm">Amount</span>
                <span className="font-bold text-blue-700">₹{Number(agreement?.amount || 0).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Mock signature pad */}
            {state !== 'done' && (
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-5 bg-slate-50 text-center">
                <div className="text-slate-300 text-4xl mb-2" style={{ fontFamily: 'cursive' }}>
                  {agreement?.customerName?.split(' ').map(w => w[0]).join('. ')}.
                </div>
                <p className="text-slate-400 text-xs">Digital signature representation</p>
              </div>
            )}

            {/* Consent */}
            {state !== 'done' && (
              <>
                <div
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${consented ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300'}`}
                  onClick={() => { setConsented(c => !c); setShowError(false); }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${consented ? 'border-blue-600 bg-blue-600' : 'border-slate-300'}`}>
                      {consented && <span className="text-white text-xs font-bold">✓</span>}
                    </div>
                    <p className={`text-sm text-slate-700 ${isTamil ? 'font-tamil' : ''}`}>
                      {t(lang, 'consentSign')}
                    </p>
                  </div>
                </div>

                {showError && (
                  <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-xl">
                    <AlertCircle size={15} />
                    <span>Please provide consent before signing.</span>
                  </div>
                )}

                <button
                  onClick={handleSign}
                  disabled={state === 'signing'}
                  className="w-full bg-gradient-to-r from-indigo-700 to-blue-600 hover:from-indigo-600 hover:to-blue-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-70"
                >
                  {state === 'signing' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'signing')}</span>
                    </>
                  ) : (
                    <>
                      <PenLine size={18} />
                      <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'signAgreement')}</span>
                    </>
                  )}
                </button>
              </>
            )}

            {/* Success */}
            {state === 'done' && (
              <div className="space-y-4 animate-scale-in">
                <div className="flex flex-col items-center py-4 gap-3">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={30} className="text-green-600" />
                  </div>
                  <p className={`text-green-700 font-bold text-lg text-center ${isTamil ? 'font-tamil' : ''}`}>
                    {t(lang, 'agreementSigned')}
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t(lang, 'signatureId')}</span>
                    <span className="font-mono font-bold text-slate-800">{sigId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t(lang, 'timestamp')}</span>
                    <span className="font-semibold text-slate-700 text-right text-xs">{timestamp}</span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('eStamp')}
                  className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md"
                >
                  <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'continueToEStamp')}</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
