import React, { useState } from 'react';
import { Stamp, ChevronRight, Info, CheckCircle2 } from 'lucide-react';
import { t } from '../translations';
import { saveAgreement, appendAuditLog } from '../data';

export default function EStamp({ lang, agreement, onNavigate, onAgreementUpdate }) {
  const [state, setState] = useState('idle'); // idle | generating | done
  const isTamil = lang === 'ta';

  const stampRef = agreement?.id ? `EST-2026-${agreement.id.split('-')[2]}` : 'EST-2026-000';

  const handleGenerate = async () => {
    setState('generating');
    await new Promise(r => setTimeout(r, 2000));
    const updated = {
      ...agreement,
      stamped: true,
      stampRef,
      status: 'secured',
      hash: generateHash(),
    };
    saveAgreement(updated);
    appendAuditLog(agreement.id, 'eStamp Generated');
    onAgreementUpdate(updated);
    setState('done');
  };

  const generateHash = () => {
    const chars = '0123456789abcdef';
    return Array.from({ length: 64 }, () => chars[Math.floor(Math.random() * 16)]).join('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md">
        <div className="text-center mb-4">
          <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wide">
            🔏 {t(lang, 'prototypeLabel')} · Mock eStamp
          </span>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-700 to-teal-900 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <Stamp size={22} className="text-teal-300" />
              <div>
                <h1 className={`font-bold text-lg ${isTamil ? 'font-tamil' : ''}`}>
                  {t(lang, 'eStamping')}
                </h1>
                <p className="text-teal-300 text-sm mt-0.5">{agreement?.id}</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Info rows */}
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Agreement</span>
                <span className="font-mono text-slate-800 text-sm font-medium">{agreement?.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{t(lang, 'customer')}</span>
                <span className="font-semibold text-slate-800">{agreement?.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 text-sm">Amount</span>
                <span className="font-bold text-teal-700">₹{Number(agreement?.amount || 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className={`text-slate-500 text-sm ${isTamil ? 'font-tamil' : ''}`}>{t(lang, 'stampStatus')}</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${state === 'done' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {state === 'done' ? t(lang, 'stamped') : t(lang, 'stampPending')}
                </span>
              </div>
            </div>

            {/* Mock stamp visual */}
            {state !== 'done' && (
              <div className="border-2 border-dashed border-teal-200 rounded-xl p-5 bg-teal-50 flex flex-col items-center justify-center gap-2">
                <Stamp size={32} className={`text-teal-400 ${state === 'generating' ? 'animate-bounce' : ''}`} />
                <p className="text-teal-600 text-sm font-medium">
                  {state === 'generating' ? 'Applying e-Stamp...' : 'Ready to stamp'}
                </p>
                {state === 'generating' && (
                  <div className="flex gap-1 mt-1">
                    {[0, 1, 2].map(i => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {state === 'idle' && (
              <button
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-teal-700 to-teal-600 hover:from-teal-600 hover:to-teal-500 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Stamp size={18} />
                <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'generateEStamp')}</span>
              </button>
            )}

            {state === 'generating' && (
              <button disabled className="w-full bg-teal-300 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'generating')}</span>
              </button>
            )}

            {state === 'done' && (
              <div className="space-y-4 animate-scale-in">
                <div className="flex flex-col items-center py-3 gap-3">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={30} className="text-teal-600" />
                  </div>
                  <p className={`text-teal-700 font-bold text-lg text-center ${isTamil ? 'font-tamil' : ''}`}>
                    {t(lang, 'eStampGenerated')}
                  </p>
                </div>
                <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t(lang, 'stampReference')}</span>
                    <span className="font-mono font-bold text-slate-800">{stampRef}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t(lang, 'stampStatus')}</span>
                    <span className="bg-green-100 text-green-700 font-semibold text-xs px-2.5 py-1 rounded-full">
                      {t(lang, 'stamped')}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('securedDoc')}
                  className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md"
                >
                  <span className={isTamil ? 'font-tamil' : ''}>{t(lang, 'secureDocument')}</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex gap-2">
              <Info size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-amber-700 text-xs leading-relaxed">
                {t(lang, 'eStampDisclaimer')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
