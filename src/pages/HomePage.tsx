import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  Laptop,
  Leaf,
  MapPin,
  Megaphone,
  Palette,
  Play,
  BookOpen,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  ACTIVITY_CATEGORIES,
  HERO_SLIDES,
} from '../data/clubData';
import {
  ActivityCategoryId,
  ClubEvent,
  Language,
  NewsArticle,
  PageId,
} from '../types';
import { ErthLogo } from '../components/ErthLogo';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  language: Language;
  news: NewsArticle[];
  events: ClubEvent[];
  onNavigate: (page: PageId) => void;
  onSelectCategory: (category: ActivityCategoryId) => void;
  onOpenNewsArticle: (articleId: string) => void;
  onRegisterEvent: (eventId: string) => void;
}

const CATEGORY_ICONS: Record<ActivityCategoryId, React.ComponentType<{ className?: string }>> = {
  volunteer: Heart,
  art: Palette,
  cultural: BookOpen,
  sports: Trophy,
  tech: Laptop,
  environmental: Leaf,
  media: Camera,
  social: Users,
  scouting: Compass,
};

export const HomePage: React.FC<HomePageProps> = ({
  language,
  news,
  events,
  onNavigate,
  onSelectCategory,
  onOpenNewsArticle,
  onRegisterEvent,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const ChevronNav = isAr ? ChevronLeft : ChevronRight;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeSlide];
  const featuredEvent = events[0];
  const topRowCategories = ACTIVITY_CATEGORIES.slice(0, 5);
  const bottomRowCategories = ACTIVITY_CATEGORIES.slice(5, 9);

  return (
    <div className="pb-6">
      {/* Hero Banner */}
      <section className="relative min-h-[470px] sm:min-h-[520px] flex items-center overflow-hidden bg-[#021428]">
        <SafeImage
          src={currentSlide.image}
          alt={isAr ? currentSlide.eyebrow.ar : currentSlide.eyebrow.en}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
        />
        {/* Measured contrast scrim */}
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#021428]/95 via-[#041d38]/65 to-[#041d38]/25'
              : 'bg-gradient-to-r from-[#021428]/95 via-[#041d38]/65 to-[#041d38]/25'
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 dark:from-[#021428] via-slate-50/45 dark:via-[#021428]/65 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-24">
          <div className="max-w-lg">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.15] text-white mb-4">
              {isAr ? currentSlide.titlePart1.ar : currentSlide.titlePart1.en}{' '}
              <span className="text-[#f97316] block sm:inline">
                {isAr ? currentSlide.titleHighlight.ar : currentSlide.titleHighlight.en}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-6 max-w-md">
              {isAr ? currentSlide.subtitle.ar : currentSlide.subtitle.en}
            </p>

            <div className="flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="px-7 py-3 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white font-bold text-sm sm:text-base transition-all inline-flex items-center gap-2.5 shadow-[0_6px_24px_rgba(249,115,22,0.48)] hover:shadow-[0_8px_28px_rgba(249,115,22,0.62)] cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'اكتشف أنشطتنا' : 'Explore Activities'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="py-1.5 rounded-full text-white hover:text-[#f97316] font-medium text-sm sm:text-base transition-colors inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span className="w-9 h-9 rounded-full bg-white/15 border border-white/30 backdrop-blur-md flex items-center justify-center">
                  <Play className="w-4 h-4 fill-current" />
                </span>
                <span>{isAr ? 'شاهد الفيديو' : 'Watch Video'}</span>
              </button>
            </div>
          </div>

          {/* Slide Dots */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide
                    ? 'w-7 bg-[#f97316]'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Club Activities 9-Category Grid Card */}
        <section className="-mt-16 relative z-20 rounded-3xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_16px_44px_rgba(2,10,24,0.3)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)]">
          <div className="text-center mb-6">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              {isAr ? 'أنشطة النادي' : 'Club Activities'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-[#bdd0e3] mt-1">
              {isAr
                ? 'فرص حقيقية لاكتشاف قدراتك وتطوير مهاراتك'
                : 'Real opportunities to discover your talents and sharpen your skills'}
            </p>
          </div>

          {/* Top 5 Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {topRowCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="group rounded-2xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] hover:bg-orange-50/40 dark:hover:bg-[#082d52]/90 dark:shadow-[inset_0_1px_0_rgba(56,189,248,0.14)] px-4 py-5 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span
                    className="flex items-center justify-center transition-transform group-hover:-translate-y-0.5"
                    style={{ color: cat.accentColor }}
                  >
                    <Icon className="w-7 h-7" />
                  </span>
                  <span className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {isAr ? cat.name.ar : cat.name.en}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom 4 Categories Centered */}
          <div className="mt-3 sm:mt-4 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {bottomRowCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="group rounded-2xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] hover:bg-orange-50/40 dark:hover:bg-[#082d52]/90 dark:shadow-[inset_0_1px_0_rgba(56,189,248,0.14)] px-4 py-5 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <span
                    className="flex items-center justify-center transition-transform group-hover:-translate-y-0.5"
                    style={{ color: cat.accentColor }}
                  >
                    <Icon className="w-7 h-7" />
                  </span>
                  <span className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {isAr ? cat.name.ar : cat.name.en}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom 3-Column Bento Grid: Upcoming Events | Latest News | Join CTA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Upcoming Events */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl p-5 shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#f97316]" />
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'الفعاليات القادمة' : 'Upcoming Events'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#f97316] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            {featuredEvent && (
              <div className="relative rounded-xl overflow-hidden flex-1 min-h-[220px] flex flex-col justify-end">
                <SafeImage
                  src={featuredEvent.image}
                  alt={isAr ? featuredEvent.title.ar : featuredEvent.title.en}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031020]/95 via-[#031020]/50 to-transparent" />

                {/* Date block */}
                <div
                  className={`absolute top-3 ${
                    isAr ? 'left-3' : 'right-3'
                  } rounded-xl bg-[#f97316] text-white px-3 py-2 text-center shadow-lg tabular-nums`}
                >
                  <div className="text-lg font-extrabold leading-none">{featuredEvent.day}</div>
                  <div className="text-[11px] font-semibold mt-0.5">
                    {isAr ? featuredEvent.month.ar : featuredEvent.month.en}
                  </div>
                  <div className="text-[10px] opacity-90">{featuredEvent.year}</div>
                </div>

                <div className="relative z-10 p-4">
                  <h4 className="font-display font-bold text-base text-white">
                    {isAr ? featuredEvent.title.ar : featuredEvent.title.en}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-slate-200 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#f97316] shrink-0" />
                    <span>
                      {isAr ? featuredEvent.location.ar : featuredEvent.location.en}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1.5 line-clamp-2">
                    {isAr ? featuredEvent.description.ar : featuredEvent.description.en}
                  </p>
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(featuredEvent.id)}
                      className="px-4 py-1.5 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white text-xs font-bold shadow-[0_6px_20px_rgba(249,115,22,0.45)] inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span>{isAr ? 'سجل الآن' : 'Register Now'}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Latest News */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl p-5 shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-[#f97316]" />
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'أحدث الأخبار' : 'Latest News'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-xs font-semibold text-slate-600 dark:text-[#bdd0e3] hover:text-[#f97316] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 divide-y divide-slate-200 dark:divide-cyan-400/20">
              {news.slice(0, 3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenNewsArticle(item.id)}
                  className="w-full py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-start group cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={isAr ? item.title.ar : item.title.en}
                    className="w-24 h-16 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-cyan-400/25"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-[#f97316] transition-colors line-clamp-2">
                      {isAr ? item.title.ar : item.title.en}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-[#9cb8d4] mt-1 tabular-nums">
                      {isAr ? item.date.ar : item.date.en}
                    </p>
                  </div>
                  <ChevronNav className="w-4 h-4 text-slate-400 dark:text-sky-300/70 group-hover:text-[#f97316] shrink-0 transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Join Us CTA Card */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200/80 dark:border-cyan-400/35 bg-gradient-to-br from-white/90 to-slate-50/80 dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl p-6 shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-snug text-slate-900 dark:text-white">
                {isAr ? 'معاً ..' : 'Together ..'}
                <span className="block text-[#f97316]">
                  {isAr
                    ? 'نصنع جيلاً مبدعاً ومؤثراً'
                    : 'Building an Inspiring Generation'}
                </span>
              </h3>

              <p className="text-sm text-slate-600 dark:text-[#bdd0e3] mt-3 leading-relaxed">
                {isAr
                  ? 'انضم إلى نادي إرث، وكن جزءاً من مجتمع شبابي ملهم يساهم في صناعة التغيير وتنمية المهارات.'
                  : 'Join Erth Club and become part of an inspiring youth community driving positive change and growth.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate('membership')}
                className="px-6 py-2.5 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white text-sm font-bold inline-flex items-center gap-2 shadow-[0_6px_24px_rgba(249,115,22,0.48)] hover:shadow-[0_8px_28px_rgba(249,115,22,0.62)] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'انضم الآن' : 'Join Now'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
              <ErthLogo size="md" className="opacity-95" />
            </div>
          </div>
        </section>
      </div>

      {/* Club Video Showcase Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020c1b]/75 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/95 dark:bg-gradient-to-b dark:from-[#073058]/95 dark:via-[#052342]/96 dark:to-[#031931]/98 backdrop-blur-2xl overflow-hidden shadow-[0_20px_50px_rgba(2,10,24,0.65),inset_0_1px_0_rgba(56,189,248,0.22)]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-cyan-400/20">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                {isAr ? 'الفيلم التعريفي — نادي إرث' : 'Erth Club Showcase Film'}
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#082d52] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-[#021428]">
              <SafeImage
                src={currentSlide.image}
                alt="Erth Club Video Showcase"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021020] via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center gap-3 mb-2">
                  <ErthLogo size="sm" />
                  <span className="text-white font-display font-bold text-lg">
                    {isAr
                      ? 'نادي إرث — نصنع الحاضر... ونترك إرث المستقبل'
                      : 'Erth Club — Shaping the Present... Leaving Future Legacy'}
                  </span>
                </div>
                <p className="text-sm text-slate-200">
                  {isAr
                    ? 'أكثر من 5 سنوات من العطاء الشبابي، +20 نشاطاً سنوياً، ومجتمع يضم +500 عضو نشط في مختلف اللجان الثقافية والتقنية والتطوعية.'
                    : 'Over 5 years of youth impact, 20+ annual programs, and 500+ active members across cultural, tech, and volunteer committees.'}
                </p>
              </div>
            </div>
            <div className="px-5 py-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setVideoModalOpen(false);
                  onNavigate('about');
                }}
                className="px-4 py-2 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white text-xs font-bold shadow-[0_6px_22px_rgba(249,115,22,0.45)] cursor-pointer"
              >
                {isAr ? 'تعرّف أكثر عن النادي' : 'Learn More About Us'}
              </button>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-cyan-400/30 text-xs font-semibold cursor-pointer"
              >
                {isAr ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
