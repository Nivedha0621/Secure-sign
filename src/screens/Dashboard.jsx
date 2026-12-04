import React from 'react';
import {
  TrendingUp, CreditCard, Clock, Plus, Eye, ArrowUpRight,
  CheckCircle2, AlertCircle, Clock3,
} from 'lucide-react';
import { t } from '../translations';
import { getAgreements, getDashboardStats } from '../data';

function StatusBadge({ status, lang }) {
  const config = {
    secured: { cls: 'badge-secured', label: t(lang, 'secured') },
    signed: { cls: 'badge-signed', label: t(lang, 'signed') },
    pending: { cls: 'badge-pending', label: t(lang, 'pending') },
    completed: { cls: 'badge-signed', label: t(lang, 'completed') },
    overdue: { cls: 'badge-overdue', label: t(lang, 'overdue') },
  };
  const c = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${c.cls}`}>
      {c.label}
    </span>
  );
}

export default function Dashboard({ lang, onNavigate, onSelectAgreement }) {
  const agreements = getAgreements();
  const stats = getDashboardStats();

  const statCards = [
    {
      label: t(lang, 'totalCredit'),
      value: `₹${stats.totalCredit.toLocaleString('en-IN')}`,
      icon: CreditCard,
      color: 'from-blue-600 to-blue-700',
      shadow: 'shadow-blue-200',
      change: '+12%',
    },
    {
      label: t(lang, 'activeCredits'),
      value: stats.activeCredits,
      icon: TrendingUp,
      color: 'from-teal-500 to-teal-600',
      shadow: 'shadow-teal-100',
      change: '+2',
    },
    {
      label: t(lang, 'dueSoon'),
      value: `₹${stats.dueSoon.toLocaleString('en-IN')}`,
      icon: Clock,
      color: 'from-amber-500 to-orange-500',
      shadow: 'shadow-amber-100',
      change: '7 days',
    },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 md:pb-6 animate-fade-in">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-5 text-white flex items-center justify-between">
        <div>
          <p className={`text-blue-200 text-sm mb-1 ${lang === 'ta' ? 'font-tamil' : ''}`}>
            {lang === 'ta' ? 'வணக்கம், குமார் ஸ்டோர்ஸ்!' : 'Welcome back, Kumar Stores!'}
          </p>
          <h1 className="text-2xl font-bold">Secure-Sign</h1>
          <p className={`text-blue-300 text-sm mt-1 ${lang === 'ta' ? 'font-tamil' : ''}`}>
            {t(lang, 'tagline')}
          </p>
        </div>
        <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center">
          <ArrowUpRight size={28} className="text-white" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, shadow, change }) => (
          <div key={label} className={`bg-white rounded-2xl p-5 shadow-sm border border-slate-100 card-hover`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-md`}>
                <Icon size={18} className="text-white" />
              </div>
              <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-medium">{change}</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            <p className={`text-slate-500 text-sm mt-1 ${lang === 'ta' ? 'font-tamil' : ''}`}>{label}</p>
          </div>
        ))}
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h2 className={`font-semibold text-slate-800 ${lang === 'ta' ? 'font-tamil' : ''}`}>
            {t(lang, 'recentTransactions')}
          </h2>
          <button
            onClick={() => onNavigate('createCredit')}
            className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium px-3.5 py-2 rounded-xl transition-colors shadow-sm"
          >
            <Plus size={16} />
            <span className={lang === 'ta' ? 'font-tamil text-xs' : ''}>{t(lang, 'createNewCredit')}</span>
          </button>
        </div>

        {/* Desktop table header */}
        <div className="hidden md:grid grid-cols-5 px-5 py-2.5 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
          <span className={lang === 'ta' ? 'font-tamil normal-case' : ''}>{t(lang, 'customer')}</span>
          <span className={lang === 'ta' ? 'font-tamil normal-case' : ''}>{t(lang, 'amount')}</span>
          <span className={lang === 'ta' ? 'font-tamil normal-case' : ''}>{t(lang, 'dueDate')}</span>
          <span className={lang === 'ta' ? 'font-tamil normal-case' : ''}>{t(lang, 'status')}</span>
          <span>Actions</span>
        </div>

        {/* Agreement rows */}
        <div className="divide-y divide-slate-100">
          {agreements.slice(0, 6).map((a) => (
            <div key={a.id} className="px-5 py-4 hover:bg-slate-50 transition-colors">
              {/* Mobile layout */}
              <div className="flex items-start justify-between md:hidden">
                <div>
                  <p className="font-semibold text-slate-800">{a.customerName}</p>
                  <p className="text-blue-700 font-bold">₹{a.amount.toLocaleString('en-IN')}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{a.dueDate}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <StatusBadge status={a.status} lang={lang} />
                  <div className="flex gap-2">
                    <button
                      onClick={() => { onSelectAgreement(a.id); onNavigate('securedDoc'); }}
                      className="text-blue-700 hover:text-blue-800 text-xs flex items-center gap-1 font-medium border border-blue-200 px-2 py-1 rounded-lg"
                    >
                      <Eye size={12} /> {t(lang, 'view')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Desktop layout */}
              <div className="hidden md:grid grid-cols-5 items-center">
                <div>
                  <p className="font-semibold text-slate-800">{a.customerName}</p>
                  <p className="text-slate-400 text-xs">{a.id}</p>
                </div>
                <p className="font-bold text-blue-700">₹{a.amount.toLocaleString('en-IN')}</p>
                <p className="text-slate-600 text-sm">{a.dueDate}</p>
                <StatusBadge status={a.status} lang={lang} />
                <div className="flex gap-2">
                  <button
                    onClick={() => { onSelectAgreement(a.id); onNavigate('securedDoc'); }}
                    className="text-blue-700 hover:text-blue-800 text-xs flex items-center gap-1.5 font-medium border border-blue-200 hover:border-blue-400 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Eye size={13} /> {t(lang, 'view')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick action CTA */}
      <div
        onClick={() => onNavigate('createCredit')}
        className="bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-dashed border-blue-200 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:from-blue-100 hover:to-teal-100 transition-all group"
      >
        <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-200 rounded-2xl flex items-center justify-center mb-3 transition-colors">
          <Plus size={24} className="text-blue-700" />
        </div>
        <p className={`font-semibold text-blue-800 ${lang === 'ta' ? 'font-tamil' : ''}`}>{t(lang, 'createNewCredit')}</p>
        <p className="text-slate-500 text-sm mt-1">Convert udhar into a signed digital agreement</p>
      </div>
    </div>
  );
}
