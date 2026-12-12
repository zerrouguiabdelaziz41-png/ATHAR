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
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#021428] border-b border-cyan-400/25">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={isAr ? 'أخبار نادي إرث' : 'Erth Club News'}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#021428]/95 via-[#041d38]/75 to-[#041d38]/45'
              : 'bg-gradient-to-r from-[#021428]/95 via-[#041d38]/75 to-[#041d38]/45'
          }`}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#f97316] inline-flex items-center gap-1 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{isAr ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{isAr ? 'الأخبار' : 'News'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#223042]/90 border border-sky-300/25 text-[#f97316] flex items-center justify-center">
              <Newspaper className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isAr ? 'الأخبار' : 'News & Updates'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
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
          <div className="lg:col-span-6 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'أحدث الأخبار' : 'Latest News'}
                </h2>
              </div>

              <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as NewsCategoryId)}
                  aria-label={isAr ? 'تصفية حسب القسم' : 'Filter by category'}
                  className="h-9 px-3 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 dark:[&>option]:bg-[#052342] dark:[&>option]:text-white text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#f97316]"
                >
                  <option value="all">{isAr ? 'جميع الأقسام' : 'All Sections'}</option>
                  {NEWS_CATEGORIES.slice(1).map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {isAr ? cat.ar : cat.en}
                    </option>
                  ))}
                </select>

                <div className="relative flex-1 sm:w-44">
                  <Search className={`w-4 h-4 text-slate-400 absolute top-2.5 ${isAr ? 'left-3' : 'right-3'}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isAr ? 'ابحث في الأخبار...' : 'Search news...'}
                    className={`w-full h-9 rounded-lg border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316] ${
                      isAr ? 'pr-3 pl-8' : 'pl-3 pr-8'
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
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#f97316] text-white shadow-[0_6px_18px_rgba(249,115,22,0.45)]'
                        : 'border border-slate-200 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#041d38]/85 text-slate-700 dark:text-slate-200 hover:border-[#f97316]'
                    }`}
                  >
                    {isAr ? cat.ar : cat.en}
                  </button>
                );
              })}
            </div>

            {/* News Cards List */}
            {filteredNews.length === 0 ? (
              <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'لا توجد أخبار مطابقة لبحثك حالياً.'
                  : 'No news articles match your current filter.'}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNews.map((article) => {
                  const isSelected = activeArticle?.id === article.id;
                  const CatIcon = getCategoryIcon(article.category);
                  return (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => {
                        onSelectArticle(article.id);
                        setActiveGalleryImage(null);
                      }}
                      className={`w-full text-start rounded-xl border p-3.5 transition-all flex flex-col sm:flex-row gap-3.5 cursor-pointer ${
                        isSelected
                          ? 'border-[#f97316] bg-orange-50/40 dark:bg-[#082d52]/90'
                          : 'border-slate-200 dark:border-cyan-400/25 bg-slate-50/80 dark:bg-[#041d38]/85 hover:border-[#f97316]/60'
                      }`}
                    >
                      <SafeImage
                        src={article.image}
                        alt={isAr ? article.title.ar : article.title.en}
                        className="w-full sm:w-36 h-28 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#f97316] mb-1">
                            <CatIcon className="w-3.5 h-3.5" />
                            <span>
                              {isAr ? article.categoryLabel.ar : article.categoryLabel.en}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white line-clamp-2">
                            {isAr ? article.title.ar : article.title.en}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                            {isAr ? article.summary.ar : article.summary.en}
                          </p>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Calendar className="w-3.5 h-3.5" />
                            {isAr ? article.date.ar : article.date.en}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#f97316] font-semibold">
                            <span>{isAr ? 'أقرأ المزيد' : 'Read More'}</span>
                            <ArrowIcon className="w-3.5 h-3.5" />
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
          {activeArticle && (
            <article className="lg:col-span-6 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span>{isAr ? 'الرئيسية' : 'Home'}</span>
                  <span>/</span>
                  <span>{isAr ? 'الأخبار' : 'News'}</span>
                  <span>/</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium">
                    {isAr ? activeArticle.categoryLabel.ar : activeArticle.categoryLabel.en}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setSearchQuery('');
                  }}
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#f97316] cursor-pointer whitespace-nowrap"
                >
                  <span>{isAr ? 'العودة إلى الأخبار' : 'Back to News'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f97316] mb-1.5">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>
                    {isAr ? activeArticle.categoryLabel.ar : activeArticle.categoryLabel.en}
                  </span>
                </div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                  {isAr ? activeArticle.title.ar : activeArticle.title.en}
                </h2>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#f97316]" />
                    {isAr ? activeArticle.date.ar : activeArticle.date.en}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#f97316]" />
                    {isAr ? activeArticle.author.ar : activeArticle.author.en}
                  </span>
                </div>
              </div>

              {/* Hero Article Photo */}
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-cyan-400/25 aspect-video bg-[#021428]">
                <SafeImage
                  src={displayedHeroImage}
                  alt={isAr ? activeArticle.title.ar : activeArticle.title.en}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Article Body */}
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{isAr ? para.ar : para.en}</p>
                ))}
              </div>

              <div className="text-center py-2">
                <p className="font-display font-bold text-base text-[#f97316]">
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
                      onClick={() => setActiveGalleryImage(thumb)}
                      className={`h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#f97316]'
                          : 'border-slate-200 dark:border-cyan-400/25 opacity-80 hover:opacity-100'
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
                className="w-full py-3 rounded-xl bg-[#f97316] hover:bg-[#ff7f24] text-white font-bold text-sm shadow-[0_6px_24px_rgba(249,115,22,0.45)] hover:shadow-[0_8px_28px_rgba(249,115,22,0.6)] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{isAr ? 'العودة إلى قائمة الأخبار' : 'Back to News & Home'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </article>
          )}
        </div>
      </div>
    </div>
  );
};
