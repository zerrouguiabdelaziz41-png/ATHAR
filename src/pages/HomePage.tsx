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
import { MotionModal } from '../components/MotionModal';
import { SafeImage } from '../components/SafeImage';
import { prefersReducedMotion } from '../utils/motion';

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
  const [carouselPaused, setCarouselPaused] = useState(false);

  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const ChevronNav = isAr ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (carouselPaused || videoModalOpen || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [carouselPaused, videoModalOpen]);

  const currentSlide = HERO_SLIDES[activeSlide];
  const featuredEvent = events[0];
  const topRowCategories = ACTIVITY_CATEGORIES.slice(0, 5);
  const bottomRowCategories = ACTIVITY_CATEGORIES.slice(5, 9);

  return (
    <div className="pb-6">
      {/* Hero Banner */}
      <section
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocusCapture={() => setCarouselPaused(true)}
        onBlurCapture={() => setCarouselPaused(false)}
        className="relative min-h-[520px] sm:min-h-[580px] flex items-center overflow-hidden bg-[#012041]"
      >
        <SafeImage
          src={currentSlide.image}
          alt={isAr ? currentSlide.eyebrow.ar : currentSlide.eyebrow.en}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 scale-[1.02]"
        />
        {/* Deep #012041 / #012B54 atmospheric wash & #FF8A00 rim bloom over hero photography */}
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/80 to-[#012B54]/35'
              : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/80 to-[#012B54]/35'
          }`}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 20% 28%, rgba(255, 138, 0, 0.2), transparent 48%)',
          }}
          aria-hidden="true"
        />
        {/* Subtle generative orbital geometry in Hero */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g fill="none" stroke="#0877C9" strokeWidth="0.8">
            <circle cx={isAr ? '220' : '980'} cy="250" r="180" strokeDasharray="5 7" />
            <circle cx={isAr ? '220' : '980'} cy="250" r="270" stroke="#FF8A00" strokeOpacity="0.65" />
            <circle cx={isAr ? '220' : '980'} cy="250" r="360" strokeDasharray="2 9" />
          </g>
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#F4F7FB] dark:from-[#012041] via-[#F4F7FB]/45 dark:via-[#012041]/65 to-transparent" />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-28">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0877C9] tracking-wide mb-2">
              {isAr ? currentSlide.eyebrow.ar : currentSlide.eyebrow.en}
            </p>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.14] text-[#F4F7FB] mb-4 drop-shadow-[0_6px_22px_rgba(1,32,65,0.55)]">
              {isAr ? currentSlide.titlePart1.ar : currentSlide.titlePart1.en}{' '}
              <span
                className={`${
                  isAr ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
                } from-[#FFB85C] via-[#FF8A00] to-[#FF8A00] bg-clip-text text-transparent drop-shadow-[0_4px_18px_rgba(255,138,0,0.45)] block sm:inline`}
              >
                {isAr ? currentSlide.titleHighlight.ar : currentSlide.titleHighlight.en}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#AFC4D8] leading-relaxed mb-7 max-w-md">
              {isAr ? currentSlide.subtitle.ar : currentSlide.subtitle.en}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="t-learn t-press px-7 py-3 rounded-full erth-btn-vibrant font-bold text-sm sm:text-base inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'اكتشف أنشطتنا' : 'Explore Activities'}</span>
                <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="t-press px-5 py-2.5 rounded-full bg-[#012B54]/65 hover:bg-[#012B54]/90 border border-[#0877C9]/45 hover:border-[#FF8A00] backdrop-blur-2xl text-[#F4F7FB] font-semibold text-sm sm:text-base transition-all inline-flex items-center gap-2.5 shadow-[0_10px_28px_rgba(1,32,65,0.4),inset_0_1px_0_rgba(244,247,251,0.18)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span className="w-7 h-7 rounded-full bg-[#FF8A00]/22 border border-[#FF8A00]/60 flex items-center justify-center shadow-[0_0_12px_rgba(255,138,0,0.4)]">
                  <Play className="w-3.5 h-3.5 fill-current text-[#FF8A00]" aria-hidden="true" />
                </span>
                <span>{isAr ? 'شاهد الفيديو' : 'Watch Video'}</span>
              </button>
            </div>
          </div>

          {/* Slide Controls & Indicators */}
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              className="t-press w-10 h-10 rounded-full bg-[#012B54]/70 hover:bg-[#FF8A00] border border-[#0877C9]/45 hover:border-[#FF8A00] text-[#F4F7FB] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            >
              {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <div className="flex items-center gap-1">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={isAr ? `الشريحة ${idx + 1}` : `Slide ${idx + 1}`}
                  aria-pressed={idx === activeSlide}
                  onClick={() => setActiveSlide(idx)}
                  className="t-press min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full cursor-pointer"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-[var(--duration-fast)] ${
                      idx === activeSlide
                        ? 'w-8 bg-[#FF8A00] shadow-[0_0_12px_rgba(255,138,0,0.75)]'
                        : 'w-2.5 bg-[#AFC4D8]/50 hover:bg-[#F4F7FB]'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
              onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="t-press w-10 h-10 rounded-full bg-[#012B54]/70 hover:bg-[#FF8A00] border border-[#0877C9]/45 hover:border-[#FF8A00] text-[#F4F7FB] backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            >
              {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Club Activities 9-Category Frosted Glass Card */}
        <section className="-mt-16 relative z-20 rounded-3xl erth-glass erth-generative-surface p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#012041] dark:text-[#F4F7FB]">
              {isAr ? 'أنشطة النادي' : 'Club Activities'}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-1">
              {isAr
                ? 'فرص حقيقية لاكتشاف قدراتك وتطوير مهاراتك'
                : 'Real opportunities to discover your talents and sharpen your skills'}
            </p>
          </div>

          {/* Top 5 Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {topRowCategories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  style={{ '--stagger-index': idx } as React.CSSProperties}
                  className="t-stagger-item t-press group rounded-2xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:bg-[#FFFFFF]/95 dark:hover:bg-[#012B54]/95 px-4 py-5 flex flex-col items-center justify-center text-center gap-2 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-xl erth-icon-tile erth-3d-icon flex items-center justify-center text-[#FF8A00] group-hover:-translate-y-1 group-hover:scale-105">
                    <Icon className="w-6 h-6 text-[#FF8A00]" />
                  </span>
                  <span className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors whitespace-nowrap mt-1">
                    {isAr ? cat.name.ar : cat.name.en}
                  </span>
                  <span className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] line-clamp-1 max-w-full">
                    {isAr ? cat.description.ar : cat.description.en}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom 4 Categories Centered */}
          <div className="mt-3 sm:mt-4 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {bottomRowCategories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  style={{ '--stagger-index': idx + 5 } as React.CSSProperties}
                  className="t-stagger-item t-press group rounded-2xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] dark:hover:border-[#FF8A00] hover:bg-[#FFFFFF]/95 dark:hover:bg-[#012B54]/95 px-4 py-5 flex flex-col items-center justify-center text-center gap-2 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-xl erth-icon-tile erth-3d-icon flex items-center justify-center text-[#FF8A00] group-hover:-translate-y-1 group-hover:scale-105">
                    <Icon className="w-6 h-6 text-[#FF8A00]" />
                  </span>
                  <span className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors whitespace-nowrap mt-1">
                    {isAr ? cat.name.ar : cat.name.en}
                  </span>
                  <span className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] line-clamp-1 max-w-full">
                    {isAr ? cat.description.ar : cat.description.en}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom 3-Column Bento Grid: Upcoming Events | Latest News | Join CTA */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Upcoming Events */}
          <div className="lg:col-span-4 rounded-3xl erth-glass erth-3d-card p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#FF8A00]" />
                <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'الفعاليات القادمة' : 'Upcoming Events'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="t-learn t-press text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
              </button>
            </div>

            {featuredEvent ? (
              <div className="relative rounded-2xl erth-3d-frame overflow-hidden flex-1 min-h-[220px] flex flex-col justify-end border border-[#0877C9]/35 group">
                <SafeImage
                  src={featuredEvent.image}
                  alt={isAr ? featuredEvent.title.ar : featuredEvent.title.en}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012041]/96 via-[#012B54]/60 to-transparent" />

                {/* Date block */}
                <div
                  className={`absolute top-3 ${
                    isAr ? 'left-3' : 'right-3'
                  } rounded-xl erth-btn-vibrant px-3 py-2 text-center tabular-nums`}
                >
                  <div className="text-lg font-extrabold leading-none">{featuredEvent.day}</div>
                  <div className="text-[11px] font-semibold mt-0.5">
                    {isAr ? featuredEvent.month.ar : featuredEvent.month.en}
                  </div>
                  <div className="text-[10px] opacity-90">{featuredEvent.year}</div>
                </div>

                <div className="relative z-10 p-4">
                  <h4 className="font-display font-bold text-base text-[#F4F7FB]">
                    {isAr ? featuredEvent.title.ar : featuredEvent.title.en}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-[#AFC4D8] mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" />
                    <span>
                      {isAr ? featuredEvent.location.ar : featuredEvent.location.en}
                    </span>
                  </div>
                  <p className="text-xs text-[#AFC4D8] mt-1.5 line-clamp-2">
                    {isAr ? featuredEvent.description.ar : featuredEvent.description.en}
                  </p>
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(featuredEvent.id)}
                      className="t-learn t-press px-4 py-1.5 rounded-full erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{isAr ? 'سجل الآن' : 'Register Now'}</span>
                      <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-[220px] rounded-2xl border border-dashed border-[#0877C9]/35 bg-[#FFFFFF]/60 dark:bg-[#012041]/55 p-6 flex flex-col items-center justify-center text-center gap-3">
                <Calendar className="w-8 h-8 text-[#FF8A00]" />
                <p className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr
                    ? 'لا توجد فعاليات قادمة معلنة حالياً'
                    : 'No upcoming events scheduled at the moment'}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('activities')}
                  className="t-press px-4 py-1.5 rounded-full border border-[#FF8A00]/70 text-xs font-bold text-[#D97400] dark:text-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#F4F7FB] transition-colors cursor-pointer"
                >
                  {isAr ? 'تصفح الأنشطة' : 'Browse Activities'}
                </button>
              </div>
            )}
          </div>

          {/* Latest News */}
          <div className="lg:col-span-4 rounded-3xl erth-glass erth-3d-card p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-[#FF8A00]" />
                <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'أحدث الأخبار' : 'Latest News'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="t-learn t-press text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 flex flex-col">
              {news.length === 0 ? (
                <div className="flex-1 min-h-[220px] rounded-2xl border border-dashed border-[#0877C9]/35 bg-[#FFFFFF]/60 dark:bg-[#012041]/55 p-6 flex flex-col items-center justify-center text-center gap-3">
                  <Megaphone className="w-8 h-8 text-[#0877C9]" />
                  <p className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr
                      ? 'لا توجد أخبار منشورة حالياً'
                      : 'No news articles published yet'}
                  </p>
                </div>
              ) : (
                <div className="flex-1 divide-y divide-[#0877C9]/20">
                  {news.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenNewsArticle(item.id)}
                      className="t-learn w-full py-3 first:pt-0 last:pb-0 flex items-center gap-3 text-start group cursor-pointer"
                    >
                      <SafeImage
                        src={item.image}
                        alt={isAr ? item.title.ar : item.title.en}
                        className="w-24 h-16 rounded-xl object-cover shrink-0 border border-[#0877C9]/35 shadow-[0_6px_16px_rgba(1,32,65,0.22)] group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display font-semibold text-sm text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors line-clamp-2">
                          {isAr ? item.title.ar : item.title.en}
                        </h4>
                        <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 tabular-nums">
                          {isAr ? item.date.ar : item.date.en}
                        </p>
                      </div>
                      <ChevronNav className="w-4 h-4 text-[#3E5C7A] dark:text-[#AFC4D8] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] shrink-0 transition-colors t-learn-arrow" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Join Us CTA Card */}
          <div className="lg:col-span-4 rounded-3xl erth-glass erth-3d-card erth-generative-surface p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle generative geometric accent inside CTA card */}
            <svg
              className="pointer-events-none absolute -top-10 -end-10 w-52 h-52 opacity-15 dark:opacity-20"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <g fill="none" stroke="#FF8A00" strokeWidth="1">
                <circle cx="100" cy="100" r="45" />
                <circle cx="100" cy="100" r="70" strokeDasharray="4 6" />
                <circle cx="100" cy="100" r="95" stroke="#0877C9" />
              </g>
            </svg>

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-xl bg-[#FF8A00]/14 dark:bg-[#012041]/65 border border-[#0877C9]/35 text-[#FF8A00] erth-3d-icon flex items-center justify-center mb-4">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-snug text-[#012041] dark:text-[#F4F7FB]">
                {isAr ? 'معاً ..' : 'Together ..'}
                <span className="block text-[#D97400] dark:text-[#FF8A00]">
                  {isAr
                    ? 'نصنع جيلاً مبدعاً ومؤثراً'
                    : 'Building an Inspiring Generation'}
                </span>
              </h3>

              <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-3 leading-relaxed">
                {isAr
                  ? 'انضم إلى نادي إرث، وكن جزءاً من مجتمع شبابي ملهم يساهم في صناعة التغيير وتنمية المهارات.'
                  : 'Join Erth Club and become part of an inspiring youth community driving positive change and growth.'}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate('membership')}
                className="t-learn t-press px-6 py-2.5 rounded-full erth-btn-vibrant text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{isAr ? 'انضم الآن' : 'Join Now'}</span>
                <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
              </button>
              <ErthLogo size="md" className="opacity-95 drop-shadow-[0_8px_18px_rgba(1,32,65,0.35)]" />
            </div>
          </div>
        </section>
      </div>

      {/* Club Video Showcase Modal */}
      <MotionModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        ariaLabelledBy="home-video-title"
        maxWidthClass="max-w-2xl"
        panelClassName="overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#0877C9]/25">
          <h3 id="home-video-title" className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
            {isAr ? 'الفيلم التعريفي — نادي إرث' : 'Erth Club Showcase Film'}
          </h3>
          <button
            type="button"
            onClick={() => setVideoModalOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="t-press w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="relative aspect-video bg-[#012041]">
          <SafeImage
            src={currentSlide.image}
            alt="Erth Club Video Showcase"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012041] via-[#012B54]/50 to-transparent flex flex-col justify-end p-6">
            <div className="flex items-center gap-3 mb-2">
              <ErthLogo size="sm" />
              <span className="text-[#F4F7FB] font-display font-bold text-lg">
                {isAr
                  ? 'نادي إرث — نصنع الحاضر... ونترك إرث المستقبل'
                  : 'Erth Club — Shaping the Present... Leaving Future Legacy'}
              </span>
            </div>
            <p className="text-sm text-[#AFC4D8]">
              {isAr
                ? 'منصة شبابية تأسست عام 2026م في دار الشباب مراكب قدور بسوق أهراس لصقل المواهب وتنمية القدرات عبر تسعة مجالات ثقافية وفنية وتقنية وتطوعية.'
                : 'A youth platform founded in 2026 at Dar El Chebab Marakeb Kaddour, Souk Ahras, cultivating talent across nine cultural, artistic, tech, and volunteer tracks.'}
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
            className="t-press px-4 py-2 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer"
          >
            {isAr ? 'تعرّف أكثر عن النادي' : 'Learn More About Us'}
          </button>
          <button
            type="button"
            onClick={() => setVideoModalOpen(false)}
            className="t-press px-4 py-2 rounded-xl border border-[#0877C9]/35 text-[#012041] dark:text-[#F4F7FB] text-xs font-semibold cursor-pointer"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </MotionModal>
    </div>
  );
};
