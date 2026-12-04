import React, { useState } from 'react';
import {
  LayoutDashboard, FileText, CreditCard, Users, Settings,
  LogOut, Menu, X, Shield, Bell, ChevronRight, TrendingUp,
  AlertCircle, Globe,
} from 'lucide-react';
import { t } from '../translations';

const NAV_ITEMS = [
  { key: 'dashboard', icon: LayoutDashboard },
  { key: 'createCredit', icon: CreditCard },
  { key: 'documents', icon: FileText },
  { key: 'repayments', icon: TrendingUp },
  { key: 'customers', icon: Users },
  { key: 'settings', icon: Settings },
];

export default function Layout({ children, currentScreen, onNavigate, lang, onLangChange, retailerName = 'Kumar Stores' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLabel = (key) => t(lang, key);

  const handleNav = (key) => {
    onNavigate(key);
    setMobileOpen(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-slate-200 shadow-sm">
        {/* Brand */}
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-100">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-slate-800 leading-none text-sm">Secure-Sign</p>
            <p className="text-xs text-slate-500 mt-0.5">{retailerName}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ key, icon: Icon }) => {
            const active = currentScreen === key;
            return (
              <button
                key={key}
                onClick={() => handleNav(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'sidebar-active'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <Icon size={18} />
                <span className={lang === 'ta' ? 'font-tamil text-xs' : ''}>{navLabel(key)}</span>
                {active && <ChevronRight size={14} className="ml-auto opacity-70" />}
              </button>
            );
          })}
        </nav>

        {/* Language + Logout */}
        <div className="px-3 py-4 border-t border-slate-100 space-y-2">
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl">
            <Globe size={14} className="text-slate-400" />
            <button
              onClick={() => onLangChange('en')}
              className={`text-xs px-2 py-0.5 rounded-full transition-all ${lang === 'en' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-500 hover:text-slate-700'}`}
            >EN</button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => onLangChange('ta')}
              className={`text-xs px-2 py-0.5 rounded-full transition-all font-tamil ${lang === 'ta' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-500 hover:text-slate-700'}`}
            >தமிழ்</button>
          </div>
          <button
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all"
          >
            <LogOut size={18} />
            <span className={lang === 'ta' ? 'font-tamil text-xs' : ''}>{t(lang, 'logout')}</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl transform transition-transform duration-300 md:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-blue-700" />
            <span className="font-bold text-slate-800">Secure-Sign</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        <nav className="px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ key, icon: Icon }) => {
            const active = currentScreen === key;
            return (
              <button
                key={key}
                onClick={() => handleNav(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active ? 'sidebar-active' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={18} />
                <span className={lang === 'ta' ? 'font-tamil text-xs' : ''}>{navLabel(key)}</span>
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 px-3 py-4 border-t border-slate-100">
          <button
            onClick={() => { onNavigate('landing'); setMobileOpen(false); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:bg-slate-100"
          >
            <LogOut size={18} />
            <span>{t(lang, 'logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-slate-500 hover:text-slate-700"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div className="md:hidden flex items-center gap-1.5">
              <Shield size={18} className="text-blue-700" />
              <span className="font-bold text-slate-800 text-sm">Secure-Sign</span>
            </div>
            <h2 className="hidden md:block text-slate-800 font-semibold capitalize">
              {navLabel(currentScreen) || currentScreen}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative text-slate-400 hover:text-slate-600 p-1">
              <Bell size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {retailerName.charAt(0)}
              </div>
              <span className="hidden md:block text-sm text-slate-700 font-medium">{retailerName}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex md:hidden z-30">
        {NAV_ITEMS.slice(0, 5).map(({ key, icon: Icon }) => {
          const active = currentScreen === key;
          return (
            <button
              key={key}
              onClick={() => handleNav(key)}
              className={`flex-1 flex flex-col items-center py-2 gap-0.5 transition-colors ${active ? 'text-blue-700' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Icon size={20} />
              <span className="text-[9px] font-medium">{navLabel(key).slice(0, 8)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
