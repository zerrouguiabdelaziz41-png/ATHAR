import React, { useState } from 'react';
import { Facebook, Instagram, Youtube, X } from 'lucide-react';
import { Language, PageId } from '../types';
import { ErthLogo } from './ErthLogo';
import { MotionModal } from './MotionModal';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const isAr = language === 'ar';

  return (
    <footer className="relative z-10 border-t border-[#0877C9]/25 dark:border-[#0877C9]/40 bg-[#F4F7FB]/88 dark:bg-[#012041]/92 backdrop-blur-2xl text-[#3E5C7A] dark:text-[#AFC4D8] mt-12 shadow-[0_-10px_36px_rgba(1,32,65,0.06)] dark:shadow-[0_-12px_40px_rgba(1,16,36,0.55)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-l from-transparent via-[#0877C9]/70 to-transparent" aria-hidden="true" />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Right: Erth Logo + Copyright */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label={isAr ? 'العودة إلى الرئيسية — نادي إرث' : 'Erth Club Home'}
            className="shrink-0 cursor-pointer hover:scale-105 t-press rounded-xl"
          >
            <ErthLogo size="sm" />
          </button>
          <div className="text-xs sm:text-sm leading-relaxed">
            <div className="font-display font-bold text-[#012041] dark:text-[#F4F7FB]">
              {isAr ? 'نادي إرث' : 'Erth Club'}{' '}
              <span className="text-[#D97400] dark:text-[#FF8A00] font-semibold mx-1 text-[13px]">
                {isAr ? 'نصنع الحاضر... ونترك إرث المستقبل' : 'Shaping the Present... Leaving Future Legacy'}
              </span>
            </div>
            <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
              {isAr
                ? 'جميع الحقوق محفوظة لنادي إرث © 2026'
                : 'All rights reserved to Erth Club © 2026'}
            </div>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="YouTube"
            className="w-10 h-10 rounded-xl erth-glass-subtle erth-3d-icon hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:-translate-y-0.5 text-[#D97400] dark:text-[#FF8A00] flex items-center justify-center t-press cursor-pointer"
          >
            <Youtube className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="Instagram"
            className="w-10 h-10 rounded-xl erth-glass-subtle erth-3d-icon hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:-translate-y-0.5 text-[#D97400] dark:text-[#FF8A00] flex items-center justify-center t-press cursor-pointer"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="X"
            className="w-10 h-10 rounded-xl erth-glass-subtle erth-3d-icon hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:-translate-y-0.5 text-[#D97400] dark:text-[#FF8A00] flex items-center justify-center t-press cursor-pointer font-bold text-xs"
          >
            𝕏
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="Facebook"
            className="w-10 h-10 rounded-xl erth-glass-subtle erth-3d-icon hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:-translate-y-0.5 text-[#D97400] dark:text-[#FF8A00] flex items-center justify-center t-press cursor-pointer"
          >
            <Facebook className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Left: Legal Links */}
        <div className="flex items-center gap-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="px-2 py-1.5 rounded-lg text-[#012041] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] t-press cursor-pointer whitespace-nowrap"
          >
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </button>
          <span className="text-[#0877C9]/45" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="px-2 py-1.5 rounded-lg text-[#012041] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] t-press cursor-pointer whitespace-nowrap"
          >
            {isAr ? 'شروط الاستخدام' : 'Terms of Use'}
          </button>
        </div>
      </div>

      {/* Legal Modal with Transitions.dev + Focus Trap */}
      <MotionModal
        isOpen={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        ariaLabelledBy="footer-legal-title"
        maxWidthClass="max-w-lg"
      >
        <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-4">
          <h3 id="footer-legal-title" className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
            {legalModal === 'privacy'
              ? isAr
                ? 'سياسة الخصوصية — نادي إرث'
                : 'Privacy Policy — Erth Club'
              : isAr
                ? 'شروط الاستخدام — نادي إرث'
                : 'Terms of Use — Erth Club'}
          </h3>
          <button
            type="button"
            onClick={() => setLegalModal(null)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center t-press cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm leading-relaxed text-[#3E5C7A] dark:text-[#AFC4D8]">
          {legalModal === 'privacy'
            ? isAr
              ? 'يلتزم نادي إرث بحماية بيانات الأعضاء والمشاركين واستخدامها حصرياً لتنسيق الأنشطة والفعاليات والتواصل الرسمي ضمن لوائح النادي المعتمدة.'
              : 'Erth Club is committed to safeguarding member and participant information, using submitted details strictly for coordinating club activities, events, and official communications.'
            : isAr
              ? 'يخضع التسجيل والمشاركة في برامج وأنشطة نادي إرث للوائح التنظيمية وقيم العمل الجماعي والاحترام المتبادل بين جميع الأعضاء والمشرفين.'
              : 'Participation in Erth Club programs and events is governed by club guidelines, mutual respect, and collaborative community standards.'}
        </p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => setLegalModal(null)}
            className="px-5 py-2 rounded-xl erth-btn-vibrant text-sm font-semibold cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </MotionModal>
    </footer>
  );
};
