import React, { useState } from 'react';
import { Instagram, Linkedin, Youtube, X } from 'lucide-react';
import { Language, PageId } from '../types';
import { ErthLogo } from './ErthLogo';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const isAr = language === 'ar';

  return (
    <footer className="relative z-10 border-t border-slate-200/70 dark:border-cyan-400/30 bg-white/85 dark:bg-[#02162c]/95 backdrop-blur-xl text-slate-600 dark:text-slate-300 mt-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Right: Erth Logo + Copyright */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="shrink-0 cursor-pointer"
          >
            <ErthLogo size="sm" />
          </button>
          <div className="text-xs sm:text-sm leading-relaxed">
            <div className="font-display font-bold text-slate-900 dark:text-white">
              {isAr ? 'نادي إرث' : 'Erth Club'}{' '}
              <span className="text-[#f97316] font-medium mx-1 text-[13px]">
                {isAr ? 'نصنع الحاضر... ونترك إرث المستقبل' : 'Shaping the Present... Leaving Future Legacy'}
              </span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {isAr
                ? 'جميع الحقوق محفوظة لنادي إرث © 2025'
                : 'All rights reserved to Erth Club © 2025'}
            </div>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="YouTube"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-white dark:bg-[#041d38]/85 dark:text-sky-100 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Youtube className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="Instagram"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-white dark:bg-[#041d38]/85 dark:text-sky-100 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Instagram className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="X"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-white dark:bg-[#041d38]/85 dark:text-sky-100 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors cursor-pointer font-bold text-xs"
          >
            𝕏
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-white dark:bg-[#041d38]/85 dark:text-sky-100 hover:border-[#f97316] hover:text-[#f97316] flex items-center justify-center transition-colors cursor-pointer"
          >
            <Linkedin className="w-4 h-4" />
          </button>
        </div>

        {/* Left: Legal Links */}
        <div className="flex items-center gap-3 text-xs font-medium">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="hover:text-[#f97316] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </button>
          <span className="text-slate-400" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="hover:text-[#f97316] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isAr ? 'شروط الاستخدام' : 'Terms of Use'}
          </button>
        </div>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020c1b]/75 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/95 dark:bg-gradient-to-b dark:from-[#073058]/95 dark:via-[#052342]/96 dark:to-[#031931]/98 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(2,10,24,0.65),inset_0_1px_0_rgba(56,189,248,0.22)]">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-cyan-400/20 pb-3 mb-4">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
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
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#082d52] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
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
                className="px-5 py-2 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white text-sm font-semibold shadow-[0_6px_22px_rgba(249,115,22,0.45)] cursor-pointer"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
