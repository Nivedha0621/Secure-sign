import React, { useState, useMemo } from 'react';
import {
  TrendingUp, IndianRupee, CheckCircle2, Plus, Bell,
  ChevronDown, ChevronUp, AlertCircle, ArrowLeft,
} from 'lucide-react';
import { t } from '../translations';
import { getAgreements, getPaymentsByAgreement, savePayment } from '../data';

function ProgressBar({ percent }) {
  return (
    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-blue-600 to-teal-500 rounded-full progress-bar"
        style={{ width: `${Math.min(percent, 100)}%` }}
      />
    </div>
  );
}

function RepaymentCard({ agreement, lang, onPayment }) {
  const [expanded, setExpanded] = useState(false);
  const [showPayForm, setShowPayForm] = useState(false);
  const [payAmount, setPayAmount] = useState('');
  const [message, setMessage] = useState('');
  const [reminder, setReminder] = useState('');
  const isTamil = lang === 'ta';

  const payments = getPaymentsByAgreement(agreement.id);
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0);
  const outstanding = agreement.amount - totalPaid;
  const percent = Math.round((totalPaid / agreement.amount) * 100);
  const daysLeft = Math.ceil((new Date(agreement.dueDate) - new Date()) / (1000 * 60 * 60 * 24));

  const handleRecord = () => {
    const amt = Number(payAmount);
    if (!amt || amt <= 0) { setMessage(t(lang, 'invalidAmount')); return; }
    if (amt > outstanding) { setMessage(t(lang, 'excessAmount')); return; }
    savePayment({
      id: `PAY-${Date.now()}`,
      agreementId: agreement.id,
      amount: amt,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      note: 'Manual entry',
    });
    setMessage(t(lang, 'paymentRecorded'));
    setPayAmount('');
    setShowPayForm(false);
    onPayment(); // trigger re-render
  };

  const handleReminder = () => {
    setReminder(`${t(lang, 'reminderSent')} ${agreement.customerName}`);
    setTimeout(() => setReminder(''), 3000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors"
        onClick={() => setExpanded(e => !e)}
      >
        <div>
          <h3 className="font-bold text-slate-800">{agreement.customerName}</h3>
          <p className="text-slate-400 text-xs font-mono">{agreement.id} · Due {agreement.dueDate}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${daysLeft < 0 ? 'bg-red-100 text-red-700' : daysLeft <= 7 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
            {daysLeft < 0 ? 'Overdue' : `${daysLeft}d left`}
          </span>
          {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
        </div>
      </div>

      {/* Summary always visible */}
      <div className="px-5 pb-4">
        <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <p className="text-slate-500 text-xs mb-0.5">{t(lang, 'totalCreditLabel')}</p>
            <p className="font-bold text-slate-800">₹{agreement.amount.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-3 text-center">
            <p className="text-green-600 text-xs mb-0.5">{t(lang, 'paid')}</p>
            <p className="font-bold text-green-700">₹{totalPaid.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-3 text-center">
            <p className="text-blue-600 text-xs mb-0.5">{t(lang, 'outstanding')}</p>
            <p className="font-bold text-blue-800">₹{outstanding.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="mb-1 flex justify-between text-xs text-slate-500">
          <span>Progress</span>
          <span>{percent}%</span>
        </div>
        <ProgressBar percent={percent} />
      </div>

      {/* Expanded section */}
      {expanded && (
        <div className="border-t border-slate-100 px-5 py-4 space-y-4 animate-fade-in">
          {/* Payment history */}
          <div>
            <h4 className={`font-semibold text-slate-700 text-sm mb-3 ${isTamil ? 'font-tamil' : ''}`}>
              {t(lang, 'paymentHistory')}
            </h4>
            {payments.length === 0 && (
              <p className="text-slate-400 text-sm">No payments recorded yet.</p>
            )}
            <div className="space-y-2">
              {payments.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="text-sm text-slate-700 font-medium">{p.date}</p>
                    <p className="text-xs text-slate-400">{p.note}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-green-600">₹{p.amount.toLocaleString('en-IN')}</span>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Paid</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Messages */}
          {message && (
            <div className={`flex items-center gap-2 text-sm p-3 rounded-xl ${message.includes('✓') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              {message.includes('✓') ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
              <span>{message}</span>
            </div>
          )}
          {reminder && (
            <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-xl text-sm">
              <CheckCircle2 size={15} /> {reminder}
            </div>
          )}

          {/* Pay form */}
          {showPayForm && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 space-y-3">
              <label className={`text-sm font-semibold text-blue-800 ${isTamil ? 'font-tamil' : ''}`}>
                {t(lang, 'paymentAmount')}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">₹</span>
                  <input
                    type="number"
                    className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-blue-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={payAmount}
                    onChange={e => { setPayAmount(e.target.value); setMessage(''); }}
                    placeholder={`Max ₹${outstanding.toLocaleString('en-IN')}`}
                    max={outstanding}
                  />
                </div>
                <button
                  onClick={handleRecord}
                  className="px-4 py-2.5 bg-blue-700 text-white rounded-xl text-sm font-semibold hover:bg-blue-800 transition-colors"
                >
                  {t(lang, 'save')}
                </button>
                <button
                  onClick={() => { setShowPayForm(false); setMessage(''); setPayAmount(''); }}
                  className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm hover:bg-slate-50 transition-colors"
                >
                  {t(lang, 'cancel')}
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          {!showPayForm && outstanding > 0 && (
            <div className="flex gap-2">
              <button
                onClick={() => setShowPayForm(true)}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
              >
                <Plus size={15} />
                <span className={isTamil ? 'font-tamil text-xs' : ''}>{t(lang, 'recordPayment')}</span>
              </button>
              <button
                onClick={handleReminder}
                className="flex-1 flex items-center justify-center gap-2 border border-amber-200 text-amber-700 hover:bg-amber-50 text-sm font-semibold py-2.5 rounded-xl transition-colors"
              >
                <Bell size={15} />
                <span className={isTamil ? 'font-tamil text-xs' : ''}>{t(lang, 'sendReminder')}</span>
              </button>
            </div>
          )}
          {outstanding <= 0 && (
            <div className="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded-xl text-sm font-semibold">
              <CheckCircle2 size={16} /> Fully Repaid
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Repayments({ lang, selectedAgreementId }) {
  const [tick, setTick] = useState(0);
  const agreements = getAgreements();
  const isTamil = lang === 'ta';

  // If a specific agreement is selected, show it first
  const sorted = useMemo(() => {
    if (!selectedAgreementId) return agreements;
    return [
      ...agreements.filter(a => a.id === selectedAgreementId),
      ...agreements.filter(a => a.id !== selectedAgreementId),
    ];
  }, [agreements, selectedAgreementId, tick]);

  return (
    <div className="p-4 md:p-6 pb-24 md:pb-6 animate-fade-in">
      <div className="mb-5">
        <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
          {t(lang, 'repaymentTracking')}
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">Track and record customer repayments</p>
      </div>
      <div className="space-y-4 max-w-2xl">
        {sorted.map(a => (
          <RepaymentCard
            key={a.id}
            agreement={a}
            lang={lang}
            onPayment={() => setTick(t => t + 1)}
          />
        ))}
        {sorted.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <TrendingUp size={32} className="mx-auto mb-3 opacity-40" />
            <p>No agreements to track.</p>
          </div>
        )}
      </div>
    </div>
  );
}
