import React, { useEffect, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { AccountRole, Language, PageId, ThemeMode } from '../types';
import { ErthLogo } from './ErthLogo';
import { MotionModal } from './MotionModal';
import { getCssDurationMs, prefersReducedMotion } from '../utils/motion';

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
  theme,
  onToggleTheme,
  activeRole,
  onSelectRole,
  isAuthenticated,
  onSignIn,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [accountMenuRendered, setAccountMenuRendered] = useState(false);
  const [accountMenuClosing, setAccountMenuClosing] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const accountCloseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!accountMenuOpen && !mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAccountMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [accountMenuOpen, mobileMenuOpen]);

  useEffect(() => {
    if (accountCloseTimerRef.current) {
      window.clearTimeout(accountCloseTimerRef.current);
      accountCloseTimerRef.current = null;
    }

    if (accountMenuOpen) {
      setAccountMenuClosing(false);
      setAccountMenuRendered(true);
    } else if (accountMenuRendered) {
      if (prefersReducedMotion()) {
        setAccountMenuClosing(false);
        setAccountMenuRendered(false);
      } else {
        setAccountMenuClosing(true);
        const closeMs = getCssDurationMs('--dropdown-close-dur', 150);
        accountCloseTimerRef.current = window.setTimeout(() => {
          setAccountMenuClosing(false);
          setAccountMenuRendered(false);
        }, closeMs);
      }
    }

    return () => {
      if (accountCloseTimerRef.current) {
        window.clearTimeout(accountCloseTimerRef.current);
      }
    };
  }, [accountMenuOpen, accountMenuRendered]);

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

  const utilityBtnTone = isTransparentHero
    ? 'border-[#0877C9]/45 bg-[#012B54]/65 hover:bg-[#012B54]/90 text-[#F4F7FB] hover:border-[#FF8A00]'
    : 'border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] dark:bg-[#012B54]/75 dark:hover:bg-[#012B54] text-[#012041] dark:text-[#F4F7FB] hover:border-[#FF8A00]';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] ${
          isTransparentHero
            ? 'bg-gradient-to-b from-[#012041]/85 via-[#012B54]/45 to-transparent border-b border-[#0877C9]/30 backdrop-blur-[8px] shadow-none'
            : 'border-b border-[#0877C9]/25 dark:border-[#0877C9]/40 bg-[#F4F7FB]/88 dark:bg-[#012041]/88 backdrop-blur-2xl shadow-[0_12px_36px_rgba(1,32,65,0.12)] dark:shadow-[0_14px_40px_rgba(1,16,36,0.72)]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Zone: Erth Club Logo + Name */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-start shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] rounded-xl p-1 t-press cursor-pointer"
          >
            <ErthLogo
              size="sm"
              className="w-[46px] h-[46px] group-hover:scale-105 drop-shadow-[0_6px_14px_rgba(1,32,65,0.4)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)]"
            />
            <div className="leading-tight">
              <div
                className={`font-display font-bold text-base sm:text-lg whitespace-nowrap transition-colors duration-[var(--duration-quick)] ${
                  isTransparentHero
                    ? 'text-[#F4F7FB] drop-shadow-sm'
                    : 'text-[#012041] dark:text-[#F4F7FB]'
                }`}
              >
                {isAr ? 'نادي إرث' : 'Erth Club'}
              </div>
              <div
                className={`text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--duration-quick)] ${
                  isTransparentHero ? 'text-[#FF8A00]' : 'text-[#D97400] dark:text-[#FF8A00]'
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
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2.5 text-sm font-medium transition-colors duration-[var(--duration-quick)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00] rounded ${
                    active
                      ? isTransparentHero
                        ? 'text-[#FF8A00] font-bold'
                        : 'text-[#D97400] dark:text-[#FF8A00] font-bold'
                      : isTransparentHero
                        ? 'text-[#F4F7FB] hover:text-[#FF8A00]'
                        : 'text-[#012041] hover:text-[#0877C9] dark:text-[#AFC4D8] dark:hover:text-[#F4F7FB]'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[1px] h-[2.5px] bg-[#FF8A00] rounded-full shadow-[0_0_12px_rgba(255,138,0,0.85)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-smooth-out)] origin-center ${
                      active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Utility Zone: Theme Toggle + Language Toggle + Auth / Account */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Light / Dark Theme Switcher with transitions.dev Icon Swap */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? isAr
                    ? 'التبديل إلى الوضع النهاري'
                    : 'Switch to Light Mode'
                  : isAr
                    ? 'التبديل إلى الوضع الليلي'
                    : 'Switch to Dark Mode'
              }
              aria-pressed={theme === 'dark'}
              title={
                theme === 'dark'
                  ? isAr
                    ? 'الوضع النهاري'
                    : 'Light Mode'
                  : isAr
                    ? 'الوضع الليلي'
                    : 'Dark Mode'
              }
              className={`h-10 w-10 rounded-full border backdrop-blur-xl flex items-center justify-center cursor-pointer t-press shadow-[inset_0_1px_0_rgba(244,247,251,0.18)] ${utilityBtnTone}`}
            >
              <span className="t-icon-swap" data-state={theme === 'dark' ? 'a' : 'b'}>
                <span className="t-icon" data-icon="a" aria-hidden="true">
                  <Sun className="w-4 h-4 text-[#FF8A00]" />
                </span>
                <span className="t-icon" data-icon="b" aria-hidden="true">
                  <Moon className="w-4 h-4 text-[#0877C9]" />
                </span>
              </span>
            </button>

            {/* Segmented EN | AR Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              title={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              aria-label={isAr ? 'تبديل اللغة' : 'Switch Language'}
              className={`h-10 p-1 rounded-full border backdrop-blur-xl flex items-center gap-0.5 cursor-pointer t-press shadow-[inset_0_1px_0_rgba(244,247,251,0.18)] ${
                isTransparentHero
                  ? 'border-[#0877C9]/45 bg-[#012B54]/60 hover:border-[#FF8A00]'
                  : 'border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/80 dark:bg-[#012B54]/80 hover:border-[#FF8A00] dark:hover:border-[#FF8A00]'
              }`}
            >
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors duration-[var(--duration-quick)] ${
                  !isAr
                    ? 'bg-[#FF8A00] text-[#F4F7FB] shadow-[0_4px_12px_rgba(255,138,0,0.45)]'
                    : isTransparentHero
                      ? 'text-[#AFC4D8]'
                      : 'text-[#3E5C7A] dark:text-[#AFC4D8]'
                }`}
              >
                EN
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors duration-[var(--duration-quick)] ${
                  isAr
                    ? 'bg-[#FF8A00] text-[#F4F7FB] shadow-[0_4px_12px_rgba(255,138,0,0.45)]'
                    : isTransparentHero
                      ? 'text-[#AFC4D8]'
                      : 'text-[#3E5C7A] dark:text-[#AFC4D8]'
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
                  className={`h-10 px-4 rounded-full border backdrop-blur-xl text-xs font-bold t-press flex items-center gap-1.5 cursor-pointer whitespace-nowrap shadow-[inset_0_1px_0_rgba(244,247,251,0.18)] ${utilityBtnTone}`}
                >
                  <LogIn className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                  <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('membership')}
                  className="h-10 px-4 rounded-full erth-btn-vibrant text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'انضم إلينا' : 'Join Now'}</span>
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  aria-label={isAr ? 'حسابي' : 'My Account'}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                  title={isAr ? 'حسابي' : 'My Account'}
                  className={`h-10 px-3.5 rounded-full border t-press flex items-center gap-2 cursor-pointer text-xs font-bold ${
                    currentPage === 'account' || accountMenuOpen
                      ? 'border-[#FF8A00] bg-[#FF8A00] text-[#F4F7FB] shadow-[0_6px_22px_rgba(255,138,0,0.48)]'
                      : `${utilityBtnTone} backdrop-blur-xl`
                  }`}
                >
                  <User className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{isAr ? 'حسابي' : 'Account'}</span>
                </button>

                {accountMenuRendered && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setAccountMenuOpen(false)}
                    />
                    <div
                      role="menu"
                      data-origin={isAr ? 'top-left' : 'top-right'}
                      className={`t-dropdown ${
                        accountMenuOpen && !accountMenuClosing
                          ? 'is-open'
                          : accountMenuClosing
                            ? 'is-closing'
                            : ''
                      } absolute top-11 ${
                        isAr ? 'left-0' : 'right-0'
                      } z-40 w-64 rounded-2xl erth-glass p-2`}
                    >
                      <div className="px-3 py-2 border-b border-[#0877C9]/25">
                        <p className="text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8]">
                          {isAr ? 'حسابك في نادي إرث' : 'Your Erth Account'}
                        </p>
                      </div>

                      <div className="mt-1.5 space-y-1">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleNavClick('account')}
                          className="w-full text-start px-3 py-2.5 rounded-xl text-sm font-semibold erth-btn-vibrant flex items-center gap-2.5 cursor-pointer"
                        >
                          <LayoutDashboard className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{isAr ? 'فتح لوحة الحساب' : 'Open Account Portal'}</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleNavClick('membership')}
                          className="w-full text-start px-3 py-2 rounded-xl text-xs font-semibold text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/12 dark:hover:bg-[#0877C9]/20 t-press flex items-center gap-2.5 cursor-pointer"
                        >
                          <UserPlus className="w-4 h-4 text-[#FF8A00] shrink-0" aria-hidden="true" />
                          <span>{isAr ? 'بوابة العضوية' : 'Membership'}</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onSignOut();
                            setAccountMenuOpen(false);
                            onNavigate('home');
                          }}
                          className="w-full text-start px-3 py-2 rounded-xl text-xs font-medium text-red-600 dark:text-red-300 hover:bg-red-500/10 t-press flex items-center gap-2.5 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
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
                className={`sm:hidden h-10 w-10 rounded-full border backdrop-blur-xl flex items-center justify-center cursor-pointer t-press ${utilityBtnTone}`}
              >
                <User className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
              </button>
            )}

            {/* Mobile Drawer Button with transitions.dev Icon Swap */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? (isAr ? 'إغلاق القائمة' : 'Close menu') : (isAr ? 'القائمة' : 'Menu')}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden h-10 w-10 rounded-xl border backdrop-blur-xl flex items-center justify-center cursor-pointer t-press ${utilityBtnTone}`}
            >
              <span className="t-icon-swap" data-state={mobileMenuOpen ? 'b' : 'a'}>
                <span className="t-icon" data-icon="a" aria-hidden="true">
                  <Menu className="w-5 h-5" />
                </span>
                <span className="t-icon" data-icon="b" aria-hidden="true">
                  <X className="w-5 h-5" />
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer using transitions.dev Panel Reveal */}
        <div
          aria-hidden={!mobileMenuOpen}
          className={`lg:hidden overflow-hidden ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none h-0'}`}
        >
          <div
            data-open={mobileMenuOpen ? 'true' : 'false'}
            className="t-panel-slide border-t border-[#0877C9]/25 dark:border-[#0877C9]/40 bg-[#F4F7FB]/95 dark:bg-[#012041]/95 backdrop-blur-2xl px-4 py-3 space-y-1 shadow-[0_18px_40px_rgba(1,32,65,0.22)]"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => handleNavClick(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-start px-3 py-2.5 rounded-xl text-sm font-medium t-press cursor-pointer ${
                    active
                      ? 'erth-btn-vibrant'
                      : 'text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/10 dark:hover:bg-[#012B54]'
                  }`}
                >
                  {isAr ? item.ar : item.en}
                </button>
              );
            })}
            <div className="pt-2 border-t border-[#0877C9]/25 grid grid-cols-2 gap-2">
              {isAuthenticated ? (
                <>
                  <button
                    type="button"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => handleNavClick('account')}
                    className="px-3 py-2.5 rounded-xl text-sm font-bold erth-btn-vibrant text-center cursor-pointer"
                  >
                    {isAr ? 'لوحة الحساب' : 'My Account'}
                  </button>
                  <button
                    type="button"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => {
                      onSignOut();
                      setMobileMenuOpen(false);
                      onNavigate('home');
                    }}
                    className="px-3 py-2.5 rounded-xl text-sm font-bold border border-red-500/45 text-red-600 dark:text-red-300 hover:bg-red-500/10 text-center t-press cursor-pointer"
                  >
                    {isAr ? 'تسجيل الخروج' : 'Sign Out'}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={handleOpenLogin}
                    className="px-3 py-2.5 rounded-xl text-sm font-bold erth-btn-vibrant text-center cursor-pointer"
                  >
                    {isAr ? 'تسجيل الدخول' : 'Sign In'}
                  </button>
                  <button
                    type="button"
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => handleNavClick('membership')}
                    className="px-3 py-2.5 rounded-xl text-sm font-bold border border-[#0877C9]/45 text-[#012041] dark:text-[#AFC4D8] hover:border-[#FF8A00] text-center t-press cursor-pointer"
                  >
                    {isAr ? 'الانضمام' : 'Join Now'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sign In Modal with Transitions.dev + Focus Trap */}
      <MotionModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        ariaLabelledBy="header-login-title"
        maxWidthClass="max-w-md"
      >
        <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-5">
          <div className="flex items-center gap-2.5">
            <ErthLogo size="sm" />
            <div>
              <h2 id="header-login-title" className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
                {isAr ? 'تسجيل الدخول — نادي إرث' : 'Sign In — Erth Club'}
              </h2>
              <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                {isAr ? 'أدخل بياناتك لتسجيل الدخول' : 'Enter your credentials to sign in'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLoginModalOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center t-press cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label htmlFor="header-login-email" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
              {isAr ? 'البريد الإلكتروني' : 'Email'}
            </label>
            <input
              id="header-login-email"
              type="email"
              autoComplete="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="name@example.com"
              className="t-input w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/35 dark:border-[#0877C9]/45 bg-[#FFFFFF]/90 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00]"
            />
          </div>

          <div>
            <label htmlFor="header-login-password" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
              {isAr ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <input
                id="header-login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className={`t-input w-full h-11 rounded-xl border border-[#0877C9]/35 dark:border-[#0877C9]/45 bg-[#FFFFFF]/90 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                  isAr ? 'pr-3.5 pl-11' : 'pl-3.5 pr-11'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? isAr
                      ? 'إخفاء كلمة المرور'
                      : 'Hide password'
                    : isAr
                      ? 'إظهار كلمة المرور'
                      : 'Show password'
                }
                className={`absolute inset-y-0 ${isAr ? 'left-1' : 'right-1'} my-auto w-9 h-9 rounded-lg flex items-center justify-center text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#FF8A00] t-press cursor-pointer`}
              >
                <span className="t-icon-swap" data-state={showPassword ? 'b' : 'a'}>
                  <span className="t-icon" data-icon="a" aria-hidden="true">
                    <Eye className="w-4 h-4" />
                  </span>
                  <span className="t-icon" data-icon="b" aria-hidden="true">
                    <EyeOff className="w-4 h-4" />
                  </span>
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl erth-btn-vibrant font-bold text-sm cursor-pointer"
          >
            {isAr ? 'دخول إلى الحساب' : 'Sign In'}
          </button>

          <div className="pt-2 border-t border-[#0877C9]/25 text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
            {isAr ? 'ليس لديك عضوية بعد؟' : "Don't have a membership yet?"}{' '}
            <button
              type="button"
              onClick={() => {
                setLoginModalOpen(false);
                onNavigate('membership');
              }}
              className="font-bold text-[#D97400] dark:text-[#FF8A00] hover:underline cursor-pointer"
            >
              {isAr ? 'الانضمام إلى نادي إرث' : 'Join Erth Club'}
            </button>
          </div>
        </form>
      </MotionModal>
    </>
  );
};
