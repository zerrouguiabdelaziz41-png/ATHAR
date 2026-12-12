import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Compass,
  Home,
  MapPin,
  Search,
  User,
  Users,
} from 'lucide-react';
import { ACTIVITY_CATEGORIES, IMAGES } from '../data/clubData';
import {
  ActivityCategoryId,
  ClubActivity,
  Language,
  PageId,
} from '../types';
import { SafeImage } from '../components/SafeImage';

interface ActivitiesPageProps {
  language: Language;
  activities: ClubActivity[];
  selectedCategory: ActivityCategoryId | 'all';
  onSelectCategory: (cat: ActivityCategoryId | 'all') => void;
  enrolledActivityIds: string[];
  onEnrollActivity: (activity: ClubActivity) => void;
  onNavigate: (page: PageId) => void;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({
  language,
  activities,
  selectedCategory,
  onSelectCategory,
  enrolledActivityIds,
  onEnrollActivity,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentNotice, setRecentNotice] = useState<string | null>(null);
  const isAr = language === 'ar';

  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      const catMatch = selectedCategory === 'all' || act.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return catMatch;
      const title = (isAr ? act.title.ar : act.title.en).toLowerCase();
      const desc = (isAr ? act.description.ar : act.description.en).toLowerCase();
      return catMatch && (title.includes(q) || desc.includes(q));
    });
  }, [activities, selectedCategory, searchQuery, isAr]);

  const activeCategoryMeta = ACTIVITY_CATEGORIES.find((c) => c.id === selectedCategory);

  const handleEnroll = (act: ClubActivity) => {
    onEnrollActivity(act);
    setRecentNotice(isAr ? act.title.ar : act.title.en);
    window.setTimeout(() => setRecentNotice(null), 4000);
  };

  return (
    <div className="pb-10">
      {/* Subpage Banner */}
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#06182c]">
        <SafeImage
          src={IMAGES.workshopSeminar}
          alt={isAr ? 'أنشطة نادي إرث' : 'Erth Club Activities'}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#041324]/95 via-[#06182c]/75 to-[#06182c]/45'
              : 'bg-gradient-to-r from-[#041324]/95 via-[#06182c]/75 to-[#06182c]/45'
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
            <span className="text-white font-semibold">{isAr ? 'الأنشطة' : 'Activities'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#f97316]/15 border border-[#f97316]/40 text-[#f97316] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {activeCategoryMeta
                  ? isAr
                    ? `الأنشطة ${activeCategoryMeta.name.ar}`
                    : `${activeCategoryMeta.name.en} Activities`
                  : isAr
                    ? 'أنشطة نادي إرث'
                    : 'Erth Club Activities'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
                {activeCategoryMeta
                  ? isAr
                    ? activeCategoryMeta.description.ar
                    : activeCategoryMeta.description.en
                  : isAr
                    ? 'اكتشف مسارات النادي التسعة وسجل في البرامج التي تناسب شغفك'
                    : 'Explore nine diverse tracks and enroll in programs matching your interests'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {recentNotice && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 flex items-center justify-between gap-3 text-sm text-emerald-700 dark:text-emerald-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                {isAr
                  ? `تم إرسال طلب التسجيل في "${recentNotice}" بنجاح ويمكنك متابعته من حساب العضو.`
                  : `Registration request sent for "${recentNotice}". Track status in your Member Account.`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="text-xs font-bold underline cursor-pointer whitespace-nowrap"
            >
              {isAr ? 'عرض طلباتي' : 'View My Requests'}
            </button>
          </div>
        )}

        {/* Filter Bar */}
        <div className="rounded-2xl border border-white/50 dark:border-white/15 bg-white/75 dark:bg-[#08223f]/50 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,12,27,0.3)] p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              {isAr ? 'تصفح الأنشطة حسب المجال' : 'Browse by Activity Track'}
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className={`w-4 h-4 text-slate-400 absolute top-3 ${isAr ? 'left-3.5' : 'right-3.5'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث عن نشاط أو ورشة...' : 'Search activities...'}
                className={`w-full h-10 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#f97316] ${
                  isAr ? 'pr-4 pl-10' : 'pl-4 pr-10'
                }`}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#f97316] text-white'
                  : 'border border-slate-200 dark:border-sky-800/70 bg-slate-50 dark:bg-[#06182c] text-slate-700 dark:text-slate-300 hover:border-[#f97316]'
              }`}
            >
              {isAr ? 'جميع الأنشطة' : 'All Tracks'}
            </button>
            {ACTIVITY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#f97316] text-white'
                      : 'border border-slate-200 dark:border-sky-800/70 bg-slate-50 dark:bg-[#06182c] text-slate-700 dark:text-slate-300 hover:border-[#f97316]'
                  }`}
                >
                  {isAr ? cat.name.ar : cat.name.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Activities Grid */}
        {filteredActivities.length === 0 ? (
          <div className="rounded-2xl border border-white/50 dark:border-white/15 bg-white/75 dark:bg-[#08223f]/50 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,12,27,0.3)] p-12 text-center">
            <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
              {isAr
                ? 'لا توجد أنشطة مطابقة للتصفية الحالية.'
                : 'No activities match your current filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full bg-[#f97316] text-white text-xs font-bold cursor-pointer"
            >
              {isAr ? 'إعادة ضبط التصفية' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredActivities.map((act) => {
              const catInfo = ACTIVITY_CATEGORIES.find((c) => c.id === act.category);
              const isEnrolled = enrolledActivityIds.includes(act.id);

              return (
                <article
                  key={act.id}
                  className="rounded-2xl border border-white/50 dark:border-white/15 bg-white/75 dark:bg-[#08223f]/50 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,12,27,0.3)] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 bg-[#06182c]">
                      <SafeImage
                        src={act.image}
                        alt={isAr ? act.title.ar : act.title.en}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-white">
                        <span className="font-bold text-amber-300">
                          {catInfo ? (isAr ? catInfo.name.ar : catInfo.name.en) : ''}
                        </span>
                        <span className="tabular-nums opacity-90">{act.dateRange}</span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        {isAr ? act.title.ar : act.title.en}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {isAr ? act.description.ar : act.description.en}
                      </p>

                      <div className="pt-2 space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#f97316]" />
                          <span>{isAr ? act.schedule.ar : act.schedule.en}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#f97316]" />
                          <span>{isAr ? act.location.ar : act.location.en}</span>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                          <span className="inline-flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-[#f97316]" />
                            {isAr ? act.supervisor.ar : act.supervisor.en}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Users className="w-3.5 h-3.5 text-[#f97316]" />
                            {act.participantsCount}/{act.capacity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      disabled={isEnrolled}
                      onClick={() => handleEnroll(act)}
                      className={`w-full py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                        isEnrolled
                          ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 cursor-default'
                          : 'bg-[#f97316] hover:bg-[#ea580c] text-white'
                      }`}
                    >
                      {isEnrolled
                        ? isAr
                          ? 'تم إرسال طلب التسجيل'
                          : 'Enrollment Requested'
                        : isAr
                          ? 'سجل في النشاط'
                          : 'Enroll in Activity'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
