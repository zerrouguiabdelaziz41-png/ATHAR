import React, { useEffect, useState } from 'react';
import {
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
  onSignIn: (role: AccountRole, email?: string) => void;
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
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAr = language === 'ar';
  const isTransparentHero = currentPage !== 'account' && !isScrolled;

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  };

  const handleOpenLogin = () => {
    setAccountMenuOpen(false);
    setMobileMenuOpen(false);
    setLoginModalOpen(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectRole(activeRole);
    onSignIn(activeRole, loginEmail.trim());
    setLoginModalOpen(false);
    onNavigate('account');
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparentHero
            ? 'bg-gradient-to-b from-[#021327]/55 via-[#021327]/20 to-transparent border-b border-transparent shadow-none'
            : 'border-b border-sky-900/10 dark:border-sky-300/18 bg-white/78 dark:bg-[#03172e]/74 backdrop-blur-2xl shadow-[0_8px_32px_rgba(2,19,39,0.08)] dark:shadow-[0_10px_36px_rgba(1,10,22,0.55)]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Zone: Erth Club Logo + Name */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-start shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] rounded-xl p-1"
          >
            <ErthLogo size="sm" className="w-[46px] h-[46px] group-hover:scale-105 transition-transform" />
            <div className="leading-tight">
              <div
                className={`font-display font-bold text-base sm:text-lg whitespace-nowrap transition-colors ${
                  isTransparentHero ? 'text-white drop-shadow-sm' : 'text-[#08203a] dark:text-white'
                }`}
              >
                {isAr ? 'نادي إرث' : 'Erth Club'}
              </div>
              <div
                className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
                  isTransparentHero
                    ? 'text-sky-200/95'
                    : 'text-[#0284c7] dark:text-[#38bdf8]'
                }`}
              >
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
                      ? isTransparentHero
                        ? 'text-[#fb923c] font-bold'
                        : 'text-[#f97316] dark:text-[#fb923c] font-bold'
                      : isTransparentHero
                        ? 'text-white/90 hover:text-white'
                        : 'text-slate-700 hover:text-[#08203a] dark:text-sky-50/85 dark:hover:text-white'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#f97316] rounded-full shadow-[0_0_10px_rgba(249,115,22,0.7)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Zone: Segmented Language Toggle + Frosted Sign In / Orange Join CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Segmented EN | AR Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              title={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              aria-label={isAr ? 'تبديل اللغة' : 'Switch Language'}
              className={`h-9 p-1 rounded-full border backdrop-blur-md flex items-center gap-0.5 cursor-pointer transition-colors ${
                isTransparentHero
                  ? 'border-white/30 bg-white/10 hover:border-white/55'
                  : 'border-sky-900/15 dark:border-sky-300/25 bg-white/65 dark:bg-white/10 hover:border-[#f97316] dark:hover:border-sky-300/45'
              }`}
            >
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors ${
                  !isAr
                    ? 'bg-[#f97316] text-white shadow-sm'
                    : isTransparentHero
                      ? 'text-white/85'
                      : 'text-slate-600 dark:text-sky-100/80'
                }`}
              >
                EN
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors ${
                  isAr
                    ? 'bg-[#f97316] text-white shadow-sm'
                    : isTransparentHero
                      ? 'text-white/85'
                      : 'text-slate-600 dark:text-sky-100/80'
                }`}
              >
                AR
              </span>
            </button>

            {/* Desktop Frosted Sign In & Vibrant Orange Join CTA (or Authenticated Account Menu) */}
            {!isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenLogin}
                  className={`h-9 px-4 rounded-full border backdrop-blur-md text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    isTransparentHero
                      ? 'border-white/35 bg-white/10 hover:bg-white/20 text-white'
                      : 'border-sky-900/15 dark:border-sky-300/25 bg-white/65 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 text-[#08203a] dark:text-white'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('membership')}
                  className="h-9 px-4 rounded-full bg-gradient-to-l from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white text-xs font-bold shadow-[0_6px_20px_rgba(249,115,22,0.38)] transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{isAr ? 'انضم إلينا' : 'Join Now'}</span>
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  aria-label={isAr ? 'حسابي' : 'My Account'}
                  title={isAr ? 'حسابي' : 'My Account'}
                  className={`h-9 px-3.5 rounded-full border transition-all flex items-center gap-2 cursor-pointer text-xs font-bold ${
                    currentPage === 'account' || accountMenuOpen
                      ? 'border-[#f97316] bg-[#f97316] text-white shadow-[0_6px_22px_rgba(249,115,22,0.42)]'
                      : isTransparentHero
                        ? 'border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white hover:border-[#f97316]'
                        : 'border-sky-900/15 dark:border-sky-300/25 bg-white/65 dark:bg-white/10 backdrop-blur-xl text-[#08203a] dark:text-white hover:border-[#f97316]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{isAr ? 'حسابي' : 'Account'}</span>
                </button>

                {accountMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setAccountMenuOpen(false)}
                    />
                    <div
                      className={`absolute top-11 ${
                        isAr ? 'left-0' : 'right-0'
                      } z-40 w-64 rounded-2xl erth-glass p-2`}
                    >
                      <div className="px-3 py-2 border-b border-sky-900/10 dark:border-sky-300/18">
                        <p className="text-xs font-semibold text-slate-500 dark:text-sky-200/75">
                          {isAr ? 'حسابك في نادي إرث' : 'Your Erth Account'}
                        </p>
                      </div>

                      <div className="mt-1.5 space-y-1">
                        <button
                          type="button"
                          onClick={() => handleNavClick('account')}
                          className="w-full text-start px-3 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-l from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white shadow-[0_6px_20px_rgba(249,115,22,0.35)] transition-colors flex items-center gap-2.5 cursor-pointer"
                        >
                          <LayoutDashboard className="w-4 h-4 shrink-0" />
                          <span>{isAr ? 'فتح لوحة الحساب' : 'Open Account Portal'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleNavClick('membership')}
                          className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-sky-50 hover:bg-sky-900/5 dark:hover:bg-white/10 transition-colors flex items-center gap-2.5 cursor-pointer"
                        >
                          <UserPlus className="w-4 h-4 text-[#f97316] dark:text-[#fb923c] shrink-0" />
                          <span>{isAr ? 'بوابة العضوية' : 'Membership'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onSignOut();
                            setAccountMenuOpen(false);
                            onNavigate('home');
                          }}
                          className="w-full text-start px-3 py-2 rounded-xl text-xs font-medium text-red-600 dark:text-red-300 hover:bg-red-500/10 transition-colors flex items-center gap-2.5 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 shrink-0" />
                          <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Mobile User Button (when signed out) */}
            {!isAuthenticated && (
              <button
                type="button"
                onClick={handleOpenLogin}
                aria-label={isAr ? 'تسجيل الدخول' : 'Sign In'}
                className={`sm:hidden h-9 w-9 rounded-full border backdrop-blur-md flex items-center justify-center cursor-pointer ${
                  isTransparentHero
                    ? 'border-white/35 bg-white/10 text-white'
                    : 'border-sky-900/15 dark:border-sky-300/25 bg-white/65 dark:bg-white/10 text-[#08203a] dark:text-white'
                }`}
              >
                <User className="w-4 h-4" />
              </button>
            )}

            {/* Mobile Drawer Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={isAr ? 'القائمة' : 'Menu'}
              className={`lg:hidden h-9 w-9 rounded-xl border backdrop-blur-md flex items-center justify-center cursor-pointer ${
                isTransparentHero
                  ? 'border-white/35 bg-white/10 text-white'
                  : 'border-sky-900/15 dark:border-sky-300/25 bg-white/65 dark:bg-white/10 text-[#08203a] dark:text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-sky-900/10 dark:border-sky-300/18 bg-white/92 dark:bg-[#041d38]/95 backdrop-blur-2xl px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-start px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#f97316] text-white'
                      : 'text-slate-700 dark:text-sky-50 hover:bg-sky-900/5 dark:hover:bg-white/10'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                </button>
              );
            })}
            <div className="pt-2 border-t border-sky-900/10 dark:border-sky-300/18 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleOpenLogin}
                className="px-3 py-2.5 rounded-xl text-sm font-bold bg-[#f97316] hover:bg-[#fb923c] text-white shadow-[0_6px_20px_rgba(249,115,22,0.38)] text-center cursor-pointer"
              >
                {isAr ? 'تسجيل الدخول' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('membership')}
                className="px-3 py-2.5 rounded-xl text-sm font-bold border border-[#0284c7] dark:border-[#38bdf8] text-[#0284c7] dark:text-[#38bdf8] text-center cursor-pointer"
              >
                {isAr ? 'الانضمام' : 'Join Now'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sign In Modal */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#021226]/75 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl erth-glass p-6">
            <div className="flex items-center justify-between border-b border-sky-900/10 dark:border-sky-300/18 pb-3 mb-5">
              <div className="flex items-center gap-2.5">
                <ErthLogo size="sm" />
                <div>
                  <h2 className="font-display font-bold text-base text-[#08203a] dark:text-white">
                    {isAr ? 'تسجيل الدخول — نادي إرث' : 'Sign In — Erth Club'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-sky-200/75">
                    {isAr ? 'أدخل بياناتك لتسجيل الدخول' : 'Enter your credentials to sign in'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-sky-900/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-sky-50 mb-1.5">
                  {isAr ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-10 px-3.5 rounded-xl border border-sky-900/15 dark:border-sky-300/25 bg-white/75 dark:bg-[#021327]/55 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-100/45 focus:outline-none focus:border-[#0284c7] dark:focus:border-[#38bdf8]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-sky-50 mb-1.5">
                  {isAr ? 'كلمة المرور' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 px-3.5 rounded-xl border border-sky-900/15 dark:border-sky-300/25 bg-white/75 dark:bg-[#021327]/55 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-100/45 focus:outline-none focus:border-[#0284c7] dark:focus:border-[#38bdf8]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-l from-[#f97316] to-[#ea580c] hover:from-[#fb923c] hover:to-[#f97316] text-white font-bold text-sm shadow-[0_8px_24px_rgba(249,115,22,0.4)] transition-all cursor-pointer"
              >
                {isAr ? 'دخول إلى الحساب' : 'Sign In'}
              </button>

              <div className="pt-2 border-t border-sky-900/10 dark:border-sky-300/18 text-center text-xs text-slate-600 dark:text-sky-100/80">
                {isAr ? 'ليس لديك عضوية بعد؟' : "Don't have a membership yet?"}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setLoginModalOpen(false);
                    onNavigate('membership');
                  }}
                  className="font-bold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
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
