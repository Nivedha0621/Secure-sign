import React, { useState, useMemo } from 'react';
import { Search, Eye, Filter, ShieldCheck, PenLine, Stamp, Clock } from 'lucide-react';
import { t } from '../translations';
import { getAgreements } from '../data';

const FILTERS = ['all', 'active', 'signed', 'dueSoonFilter', 'completed'];

function StatusBadge({ status, lang }) {
  const cfg = {
    secured: { cls: 'badge-secured', icon: ShieldCheck },
    signed: { cls: 'badge-signed', icon: PenLine },
    pending: { cls: 'badge-pending', icon: Clock },
    completed: { cls: 'badge-signed', icon: ShieldCheck },
    overdue: { cls: 'badge-overdue', icon: Clock },
  };
  const { cls, icon: Icon } = cfg[status] || cfg.pending;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>
      <Icon size={11} />
      {t(lang, status)}
    </span>
  );
}

export default function DocumentVault({ lang, onNavigate, onSelectAgreement }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const isTamil = lang === 'ta';

  const agreements = getAgreements();
  const today = new Date();

  const filtered = useMemo(() => {
    return agreements.filter(a => {
      // Search
      const q = search.toLowerCase();
      const matchSearch = !q || a.customerName.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.purpose.toLowerCase().includes(q);
      // Filter
      let matchFilter = true;
      if (filter === 'active') matchFilter = a.status !== 'completed';
      if (filter === 'signed') matchFilter = a.signed;
      if (filter === 'dueSoonFilter') {
        const diff = (new Date(a.dueDate) - today) / (1000 * 60 * 60 * 24);
        matchFilter = diff >= 0 && diff <= 7;
      }
      if (filter === 'completed') matchFilter = a.status === 'completed';
      return matchSearch && matchFilter;
    });
  }, [agreements, search, filter]);

  return (
    <div className="p-4 md:p-6 pb-24 md:pb-6 animate-fade-in">
      {/* Header */}
      <div className="mb-5">
        <h1 className={`text-2xl font-bold text-slate-800 ${isTamil ? 'font-tamil' : ''}`}>
          {t(lang, 'myDocuments')}
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">{agreements.length} agreements stored securely</p>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-slate-400"
            placeholder={t(lang, 'search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1 flex-wrap">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all ${filter === f ? 'bg-blue-700 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300'} ${isTamil ? 'font-tamil' : ''}`}
            >
              {t(lang, f)}
            </button>
          ))}
        </div>
      </div>

      {/* Document grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length === 0 && (
          <div className="col-span-2 text-center py-12 text-slate-400">
            <Search size={32} className="mx-auto mb-3 opacity-40" />
            <p>No agreements found.</p>
          </div>
        )}
        {filtered.map((a) => {
          const daysLeft = Math.ceil((new Date(a.dueDate) - today) / (1000 * 60 * 60 * 24));
          return (
            <div key={a.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-slate-800">{a.customerName}</h3>
                  <p className="text-slate-400 text-xs font-mono">{a.id}</p>
                </div>
                <StatusBadge status={a.status} lang={lang} />
              </div>

              <div className="space-y-1.5 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">{t(lang, 'amount')}</span>
                  <span className="font-bold text-blue-700">₹{Number(a.amount).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">{t(lang, 'dueDate')}</span>
                  <span className={`font-medium ${daysLeft < 0 ? 'text-red-600' : daysLeft <= 7 ? 'text-amber-600' : 'text-slate-700'}`}>
                    {a.dueDate}
                    {daysLeft < 0 && <span className="ml-1 text-xs">(Overdue)</span>}
                    {daysLeft >= 0 && daysLeft <= 7 && <span className="ml-1 text-xs">({daysLeft}d left)</span>}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Purpose</span>
                  <span className="text-slate-700 font-medium">{a.purpose}</span>
                </div>
              </div>

              {/* Verification badges */}
              <div className="flex gap-1.5 mb-4 flex-wrap">
                {a.identityVerified && (
                  <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-medium">
                    <ShieldCheck size={10} /> Verified
                  </span>
                )}
                {a.signed && (
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-medium">
                    <PenLine size={10} /> Signed
                  </span>
                )}
                {a.stamped && (
                  <span className="inline-flex items-center gap-1 text-xs bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full font-medium">
                    <Stamp size={10} /> eStamped
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => { onSelectAgreement(a.id); onNavigate('securedDoc'); }}
                  className="flex-1 flex items-center justify-center gap-1.5 text-blue-700 border border-blue-200 hover:bg-blue-50 text-sm font-medium py-2 rounded-xl transition-all"
                >
                  <Eye size={14} />
                  <span className={isTamil ? 'font-tamil text-xs' : ''}>{t(lang, 'view')}</span>
                </button>
                <button
                  onClick={() => { onSelectAgreement(a.id); onNavigate('repayments'); }}
                  className="flex-1 flex items-center justify-center gap-1.5 text-slate-600 border border-slate-200 hover:bg-slate-50 text-sm font-medium py-2 rounded-xl transition-all"
                >
                  Track
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
