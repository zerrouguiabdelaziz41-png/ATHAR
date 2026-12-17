import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Camera,
  Home,
  Megaphone,
  Newspaper,
  Search,
  Trophy,
  User,
} from 'lucide-react';
import { IMAGES } from '../data/clubData';
import { Language, NewsArticle, NewsCategoryId, PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface NewsPageProps {
  language: Language;
  news: NewsArticle[];
  selectedArticleId: string;
  onSelectArticle: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

const NEWS_CATEGORIES: { id: NewsCategoryId; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'competitions', ar: 'نتائج المسابقات', en: 'Competitions' },
  { id: 'gallery', ar: 'التغطيات المصورة', en: 'Photo Coverage' },
  { id: 'achievements', ar: 'إنجازات الأعضاء', en: 'Achievements' },
  { id: 'general', ar: 'أخبار عامة', en: 'General' },
];

export const NewsPage: React.FC<NewsPageProps> = ({
  language,
  news,
  selectedArticleId,
  onSelectArticle,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<NewsCategoryId>('all');
  const [activeGalleryImage, setActiveGalleryImage] = useState<string | null>(null);

  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const filteredNews = useMemo(() => {
    return news.filter((article) => {
      const matchesCat = categoryFilter === 'all' || article.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat;
      const title = (isAr ? article.title.ar : article.title.en).toLowerCase();
      const summary = (isAr ? article.summary.ar : article.summary.en).toLowerCase();
      return matchesCat && (title.includes(q) || summary.includes(q));
    });
  }, [news, categoryFilter, searchQuery, isAr]);

  const activeArticle = useMemo(() => {
    return (
      news.find((n) => n.id === selectedArticleId) ||
      filteredNews[0] ||
      news[0]
    );
  }, [news, filteredNews, selectedArticleId]);

  const displayedHeroImage = activeGalleryImage || activeArticle?.image;

  const getCategoryIcon = (cat: NewsArticle['category']) => {
    switch (cat) {
      case 'competitions':
        return Trophy;
      case 'gallery':
        return Camera;
      case 'achievements':
        return Award;
      default:
        return Megaphone;
    }
  };

  return (
    <div className="pb-10">
      {/* Banner */}
      <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={isAr ? 'أخبار نادي إرث' : 'Erth Club News'}
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/42'
              : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/42'
          }`}
        />
        <div
          className="pointer-events-none absolute -top-20 end-10 w-72 h-72 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,138,0,0.22), transparent 70%)' }}
        />
        <svg
          className="pointer-events-none absolute -bottom-16 end-8 w-56 h-56 text-[#0877C9]/20"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1" strokeDasharray="5 6" />
          <circle cx="100" cy="100" r="52" stroke="#FF8A00" strokeOpacity="0.45" strokeWidth="1" />
        </svg>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#AFC4D8] mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#FF8A00] font-semibold">{isAr ? 'الأخبار' : 'News'}</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] flex items-center justify-center erth-3d-icon shrink-0 mt-1">
              <Newspaper className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F7FB] drop-shadow-sm">
                {isAr ? 'الأخبار' : 'News & Updates'}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm text-[#AFC4D8] mt-1.5">
                {isAr
                  ? 'كل ما هو جديد عن النادي من إنجازات، فعاليات، وتغطيات مميزة'
                  : 'All the latest club achievements, events, and photo coverage'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Master-Detail News Layout */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Right (RTL Start): News Filter & List */}
          <div className="lg:col-span-6 rounded-2xl erth-glass erth-generative-surface p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'أحدث الأخبار' : 'Latest News'}
                </h2>
              </div>

              <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as NewsCategoryId)}
                  aria-label={isAr ? 'تصفية حسب القسم' : 'Filter by category'}
                  className="h-10 px-3 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-xs font-medium text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                >
                  <option value="all">{isAr ? 'جميع الأقسام' : 'All Sections'}</option>
                  {NEWS_CATEGORIES.slice(1).map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {isAr ? cat.ar : cat.en}
                    </option>
                  ))}
                </select>

                <div className="relative flex-1 sm:w-44">
                  <Search aria-hidden="true" className={`w-4 h-4 text-[#3E5C7A] dark:text-[#AFC4D8] absolute top-3 ${isAr ? 'left-3' : 'right-3'}`} />
                  <input
                    type="search"
                    aria-label={isAr ? 'ابحث في الأخبار' : 'Search news'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isAr ? 'ابحث في الأخبار...' : 'Search news...'}
                    className={`w-full h-10 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-xs text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors ${
                      isAr ? 'pr-3 pl-9' : 'pl-3 pr-9'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Category Segmented Buttons */}
            <div className="flex flex-wrap gap-2">
              {NEWS_CATEGORIES.map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`t-press min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'erth-btn-vibrant'
                        : 'erth-glass-subtle text-[#012041] dark:text-[#F4F7FB] hover:border-[#FF8A00]'
                    }`}
                  >
                    {isAr ? cat.ar : cat.en}
                  </button>
                );
              })}
            </div>

            {/* News Cards List */}
            {filteredNews.length === 0 ? (
              <div className="py-12 rounded-xl border border-dashed border-[#0877C9]/35 bg-[#FFFFFF]/60 dark:bg-[#012041]/55 text-center text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                {news.length === 0
                  ? isAr
                    ? 'لا توجد أخبار منشورة حالياً.'
                    : 'No news articles have been published yet.'
                  : isAr
                    ? 'لا توجد أخبار مطابقة لبحثك حالياً.'
                    : 'No news articles match your current filter.'}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNews.map((article, idx) => {
                  const isSelected = activeArticle?.id === article.id;
                  const CatIcon = getCategoryIcon(article.category);
                  return (
                    <button
                      key={article.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        onSelectArticle(article.id);
                        setActiveGalleryImage(null);
                      }}
                      style={{ '--stagger-index': Math.min(idx, 7) } as React.CSSProperties}
                      className={`t-stagger-item t-learn t-press w-full text-start rounded-xl border p-3.5 erth-3d-card flex flex-col sm:flex-row gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'border-[#FF8A00] bg-[#FF8A00]/12 dark:bg-[#012B54]/90 shadow-[0_12px_28px_-8px_rgba(255,138,0,0.3)]'
                          : 'erth-glass-subtle hover:border-[#FF8A00]/70'
                      }`}
                    >
                      <SafeImage
                        src={article.image}
                        alt={isAr ? article.title.ar : article.title.en}
                        className="w-full sm:w-36 h-28 rounded-lg object-cover shrink-0 erth-3d-frame"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D97400] dark:text-[#FF8A00] mb-1">
                            <CatIcon className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                            <span>
                              {isAr ? article.categoryLabel.ar : article.categoryLabel.en}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-sm sm:text-base text-[#012041] dark:text-[#F4F7FB] line-clamp-2">
                            {isAr ? article.title.ar : article.title.en}
                          </h3>
                          <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 line-clamp-2">
                            {isAr ? article.summary.ar : article.summary.en}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                            {isAr ? article.date.ar : article.date.en}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#0877C9] dark:text-[#FF8A00] font-semibold">
                            <span>{isAr ? 'اقرأ المزيد' : 'Read More'}</span>
                            <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Left (RTL End): Selected Article Detail */}
          {activeArticle ? (
            <article key={activeArticle.id} className="lg:col-span-6 rounded-2xl erth-glass erth-generative-surface p-6 space-y-5 t-view-enter">
              <div className="flex items-center justify-between gap-2 text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span>{isAr ? 'الرئيسية' : 'Home'}</span>
                  <span>/</span>
                  <span>{isAr ? 'الأخبار' : 'News'}</span>
                  <span>/</span>
                  <span className="text-[#012041] dark:text-[#F4F7FB] font-medium">
                    {isAr ? activeArticle.categoryLabel.ar : activeArticle.categoryLabel.en}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setSearchQuery('');
                  }}
                  className="t-learn t-press inline-flex items-center gap-1 text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] cursor-pointer whitespace-nowrap transition-colors"
                >
                  <span>{isAr ? 'العودة إلى الأخبار' : 'Back to News'}</span>
                  <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
                </button>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D97400] dark:text-[#FF8A00] mb-1.5">
                  <Trophy className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                  <span>
                    {isAr ? activeArticle.categoryLabel.ar : activeArticle.categoryLabel.en}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#012041] dark:text-[#F4F7FB] leading-snug">
                  {isAr ? activeArticle.title.ar : activeArticle.title.en}
                </h2>
                <div className="mt-2 flex items-center gap-4 text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                    {isAr ? activeArticle.date.ar : activeArticle.date.en}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#0877C9]" aria-hidden="true" />
                    {isAr ? activeArticle.author.ar : activeArticle.author.en}
                  </span>
                </div>
              </div>

              {/* Hero Article Photo */}
              <div className="rounded-xl overflow-hidden border border-[#0877C9]/30 aspect-video bg-[#012041] erth-3d-frame">
                <SafeImage
                  key={displayedHeroImage}
                  src={displayedHeroImage}
                  alt={isAr ? activeArticle.title.ar : activeArticle.title.en}
                  className="w-full h-full object-cover t-view-enter"
                />
              </div>

              {/* Article Body */}
              <div className="space-y-3 text-sm sm:text-base text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{isAr ? para.ar : para.en}</p>
                ))}
              </div>

              <div className="text-center py-2">
                <p className="font-display font-bold text-base text-[#D97400] dark:text-[#FF8A00]">
                  {isAr ? activeArticle.quote.ar : activeArticle.quote.en}
                </p>
              </div>

              {/* Gallery Thumbnails */}
              <div className="grid grid-cols-4 gap-2.5">
                {activeArticle.gallery.map((thumb, idx) => {
                  const selected = (activeGalleryImage || activeArticle.image) === thumb;
                  return (
                    <button
                      key={`${thumb}-${idx}`}
                      type="button"
                      aria-label={`${isAr ? 'عرض الصورة' : 'View photo'} ${idx + 1}`}
                      onClick={() => setActiveGalleryImage(thumb)}
                      className={`t-press h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#FF8A00] shadow-[0_6px_16px_rgba(255,138,0,0.35)]'
                          : 'border-[#0877C9]/25 opacity-80 hover:opacity-100 hover:border-[#0877C9]/55'
                      }`}
                    >
                      <SafeImage
                        src={thumb}
                        alt={`${isAr ? activeArticle.title.ar : activeArticle.title.en} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="t-learn t-press w-full py-3 rounded-xl erth-btn-vibrant font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isAr ? 'العودة إلى قائمة الأخبار' : 'Back to News & Home'}</span>
                <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
              </button>
            </article>
          ) : (
            <div className="lg:col-span-6 rounded-2xl erth-glass erth-generative-surface p-10 flex flex-col items-center justify-center text-center gap-4">
              <Newspaper className="w-10 h-10 text-[#FF8A00]" />
              <div className="space-y-1">
                <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'لا توجد أخبار لعرضها حالياً' : 'No News Selected'}
                </h2>
                <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr
                    ? 'ستظهر تفاصيل الأخبار والتغطيات هنا فور نشرها من إدارة النادي.'
                    : 'Article details and photo coverage will appear here once published by the club.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-6 py-2.5 rounded-full erth-btn-vibrant text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{isAr ? 'العودة إلى الرئيسية' : 'Return Home'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
