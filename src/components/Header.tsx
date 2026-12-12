import React, { useState } from 'react';
import {
  Globe,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { AccountRole, Language, PageId, ThemeMode } from '../types';
import { ErthLogo } from './ErthLogo';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onToggleLanguage: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeRole: AccountRole;
  onSelectRole: (role: AccountRole) => void;
  isAuthenticated: boolean;
  onSignIn: (role: AccountRole) => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: PageId; ar: string; en: string }[] = [
  { id: 'home', ar: 'الرئيسية', en: 'Home' },
  { id: 'about', ar: 'عن النادي', en: 'About' },
  { id: 'activities', ar: 'الأنشطة', en: 'Activities' },
  { id: 'news', ar: 'الأخبار', en: 'News' },
  { id: 'events', ar: 'الفعاليات', en: 'Events' },
  { id: 'membership', ar: 'العضوية', en: 'Membership' },
  { id: 'contact', ar: 'تواصل معنا', en: 'Contact Us' },
];

const ROLE_OPTIONS: { id: AccountRole; ar: string; en: string }[] = [
  { id: 'member', ar: 'حساب عضو (أحمد)', en: 'Member Account (Ahmed)' },
  { id: 'supervisor', ar: 'حساب مشرف نشاط (خالد)', en: 'Supervisor Account (Khalid)' },
  { id: 'admin', ar: 'حساب مدير الموقع (سارة)', en: 'Site Admin (Sara)' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  language,
  onToggleLanguage,
  activeRole,
  onSelectRole,
  isAuthenticated,
  onSignIn,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<AccountRole>(activeRole);
  const [loginEmail, setLoginEmail] = useState('ahmed@erth-club.org');
  const [loginPassword, setLoginPassword] = useState('••••••••');

  const isAr = language === 'ar';

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  };

  const handleOpenLogin = () => {
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
    setLoginRole(activeRole);
    setLoginModalOpen(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectRole(loginRole);
    onSignIn(loginRole);
    setLoginModalOpen(false);
    onNavigate('account');
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/40 dark:border-white/15 bg-white/80 dark:bg-[#06182c]/70 backdrop-blur-2xl shadow-sm transition-colors">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Zone: Erth Club Logo + Name */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-start shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] rounded-xl p-1"
          >
            <ErthLogo size="sm" className="w-[50px] h-[50px] group-hover:scale-105 transition-transform" />
            <div className="leading-tight">
              <div className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white whitespace-nowrap">
                {isAr ? 'نادي إرث' : 'Erth Club'}
              </div>
              <div className="text-[11px] font-medium text-[#f97316] whitespace-nowrap">
                {isAr
                  ? 'نصنع الحاضر... ونترك إرث المستقبل'
                  : 'Shaping the Present... Leaving Future Legacy'}
              </div>
            </div>
          </button>

          {/* Center Navigation Links */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Main Navigation'}
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] rounded ${
                    active
                      ? 'text-[#f97316] font-bold'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#f97316] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Left Utility Icons (Language, Account Sign In / Join) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              title={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              aria-label={isAr ? 'تبديل اللغة' : 'Switch Language'}
              className="h-10 px-2.5 rounded-full border border-slate-200 dark:border-sky-800/70 bg-slate-50 dark:bg-[#08223f]/60 text-slate-700 dark:text-slate-200 hover:border-[#f97316] hover:text-[#f97316] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-semibold tabular-nums">
                {isAr ? 'EN' : 'AR'}
              </span>
            </button>

            {/* User Person Icon: Sign In / Join Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((prev) => !prev)}
                aria-label={isAr ? 'تسجيل الدخول أو الانضمام' : 'Sign In or Join'}
                title={isAr ? 'تسجيل الدخول أو الانضمام' : 'Sign In or Join'}
                className={`h-10 w-10 rounded-full border transition-colors flex items-center justify-center cursor-pointer ${
                  currentPage === 'account' || accountMenuOpen
                    ? 'border-[#f97316] bg-[#f97316] text-white'
                    : 'border-slate-200 dark:border-sky-800/70 bg-slate-50 dark:bg-[#08223f]/60 text-slate-700 dark:text-slate-200 hover:border-[#f97316] hover:text-[#f97316]'
                }`}
              >
                <User className="w-4 h-4" />
              </button>

              {accountMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setAccountMenuOpen(false)}
                  />
                  <div
                    className={`absolute top-12 ${
                      isAr ? 'left-0' : 'right-0'
                    } z-40 w-64 rounded-2xl border border-white/40 dark:border-white/15 bg-white/95 dark:bg-[#06182c]/90 backdrop-blur-2xl shadow-2xl p-2`}
                  >
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-sky-900/60">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {isAuthenticated
                          ? isAr
                            ? 'حسابك في نادي إرث'
                            : 'Your Erth Account'
                          : isAr
                            ? 'بوابة العضوية والحساب'
                            : 'Account & Membership'}
                      </p>
                    </div>

                    <div className="mt-1.5 space-y-1">
                      <button
                        type="button"
                        onClick={handleOpenLogin}
                        className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-semibold bg-[#f97316] hover:bg-[#ea580c] text-white transition-colors flex items-center gap-2.5 cursor-pointer"
                      >
                        <LogIn className="w-4 h-4 shrink-0" />
                        <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleNavClick('membership')}
                        className="w-full text-start px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#0d2a49] transition-colors flex items-center gap-2.5 cursor-pointer"
                      >
                        <UserPlus className="w-4 h-4 text-[#f97316] shrink-0" />
                        <span>{isAr ? 'الانضمام' : 'Join Now'}</span>
                      </button>

                      {isAuthenticated && (
                        <>
                          <div className="my-1 border-t border-slate-100 dark:border-sky-900/60" />
                          <button
                            type="button"
                            onClick={() => handleNavClick('account')}
                            className="w-full text-start px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#0d2a49] transition-colors flex items-center gap-2.5 cursor-pointer"
                          >
                            <LayoutDashboard className="w-4 h-4 text-[#f97316] shrink-0" />
                            <span>{isAr ? 'فتح لوحة الحساب' : 'Open Account Portal'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSignOut();
                              setAccountMenuOpen(false);
                              onNavigate('home');
                            }}
                            className="w-full text-start px-3 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2.5 cursor-pointer"
                          >
                            <LogOut className="w-4 h-4 shrink-0" />
                            <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={isAr ? 'القائمة' : 'Menu'}
              className="lg:hidden h-10 w-10 rounded-lg border border-slate-200 dark:border-sky-800/70 flex items-center justify-center text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-sky-900/60 bg-white dark:bg-[#051526] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-start px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#f97316] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#09213c]'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                </button>
              );
            })}
            <div className="pt-2 border-t border-slate-200 dark:border-sky-900/60 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleOpenLogin}
                className="px-3 py-2.5 rounded-lg text-sm font-bold bg-[#f97316] text-white text-center cursor-pointer"
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('membership')}
                className="px-3 py-2.5 rounded-lg text-sm font-bold border border-[#f97316] text-[#f97316] text-center cursor-pointer"
              >
                {isAr ? 'الانضمام' : 'Join Now'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sign In Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-white/30 dark:border-white/20 bg-white/90 dark:bg-[#08223f]/80 backdrop-blur-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-sky-900/60 pb-3 mb-5">
              <div className="flex items-center gap-2.5">
                <ErthLogo size="sm" />
                <div>
                  <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {isAr ? 'تسجيل الدخول — نادي إرث' : 'Sign In — Erth Club'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'أدخل بياناتك أو اختر نوع الحساب' : 'Sign in or select an account role'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#0d2a49] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  {isAr ? 'نوع الحساب' : 'Account Role'}
                </label>
                <div className="space-y-1.5">
                  {ROLE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setLoginRole(opt.id);
                        setLoginEmail(
                          opt.id === 'member'
                            ? 'ahmed@erth-club.org'
                            : opt.id === 'supervisor'
                              ? 'khalid@erth-club.org'
                              : 'sara@erth-club.org'
                        );
                      }}
                      className={`w-full text-start px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                        loginRole === opt.id
                          ? 'border-[#f97316] bg-[#f97316]/15 text-[#f97316]'
                          : 'border-slate-200 dark:border-sky-800/70 bg-slate-50 dark:bg-[#06182c] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {isAr ? opt.ar : opt.en}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  {isAr ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {isAr ? 'دخول إلى الحساب' : 'Sign In'}
              </button>

              <div className="pt-2 border-t border-slate-200 dark:border-sky-900/60 text-center text-xs text-slate-600 dark:text-slate-300">
                {isAr ? 'ليس لديك عضوية بعد؟' : "Don't have a membership yet?"}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setLoginModalOpen(false);
                    onNavigate('membership');
                  }}
                  className="font-bold text-[#f97316] hover:underline cursor-pointer"
                >
                  {isAr ? 'الانضمام إلى نادي إرث' : 'Join Erth Club'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
