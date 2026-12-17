import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
} from 'lucide-react';
import { IMAGES } from '../data/clubData';
import { ClubEvent, Language, PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface EventsPageProps {
  language: Language;
  events: ClubEvent[];
  registeredEventIds: string[];
  onRegisterEvent: (eventId: string) => void;
  onNavigate: (page: PageId) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({
  language,
  events,
  registeredEventIds,
  onRegisterEvent,
  onNavigate,
}) => {
  const [confirmEventName, setConfirmEventName] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id ?? '');
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const activeEvent =
    events.find((evt) => evt.id === selectedEventId) || events[0] || null;

  const handleRegister = (evt: ClubEvent) => {
    onRegisterEvent(evt.id);
    setConfirmEventName(isAr ? evt.title.ar : evt.title.en);
    window.setTimeout(() => setConfirmEventName(null), 4000);
  };

  return (
    <div className="pb-10">
      {/* Subpage Banner */}
      <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.campEvent}
          alt={isAr ? 'فعاليات نادي إرث' : 'Erth Club Events'}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className={`absolute inset-0 ${
            isAr
              ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/40'
              : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/82 to-[#012B54]/40'
          }`}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 32%, rgba(255, 138, 0, 0.2), transparent 52%)',
          }}
          aria-hidden="true"
        />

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
            <span className="text-[#FF8A00] font-semibold">{isAr ? 'الفعاليات' : 'Events'}</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] erth-3d-icon flex items-center justify-center shrink-0 mt-1">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F7FB]">
                {isAr ? 'الفعاليات القادمة' : 'Upcoming Events'}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm text-[#AFC4D8] mt-1.5">
                {isAr
                  ? 'المخيمات والملتقيات والأمسيات الحوارية المفتوحة لأعضاء وزوار نادي إرث'
                  : 'Camps, forums, and dialogue evenings open to Erth Club members and guests'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {confirmEventName && (
          <div
            role="status"
            aria-live="polite"
            className="t-toast-enter rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md px-4 py-3 flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-200"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>
              {isAr
                ? `تم تأكيد حجز مقعدك في "${confirmEventName}" بنجاح.`
                : `Your seat for "${confirmEventName}" has been reserved!`}
            </span>
          </div>
        )}

        {events.length === 0 ? (
          <div className="rounded-2xl erth-glass erth-generative-surface p-12 text-center flex flex-col items-center gap-4">
            <Calendar className="w-10 h-10 text-[#FF8A00]" />
            <div className="space-y-1 max-w-md">
              <h2 className="font-display font-bold text-xl text-[#012041] dark:text-[#F4F7FB]">
                {isAr ? 'لا توجد فعاليات قادمة معلنة حالياً' : 'No Upcoming Events Scheduled'}
              </h2>
              <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                {isAr
                  ? 'سيتم نشر الملتقيات والفعاليات الجديدة فور الإعلان عنها من إدارة النادي.'
                  : 'New camps and dialogue forums will appear here once announced by the club.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('activities')}
              className="px-6 py-2.5 rounded-full erth-btn-vibrant text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{isAr ? 'تصفح الأنشطة' : 'Explore Activities'}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Master List (7 cols): Interactive Selectable Event Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {events.map((evt, idx) => {
                const isRegistered = registeredEventIds.includes(evt.id);
                const isSelected = activeEvent?.id === evt.id;
                const seatsRemaining = Math.max(0, evt.seatsLeft - (isRegistered ? 1 : 0));

                return (
                  <article
                    key={evt.id}
                    style={{ '--stagger-index': Math.min(idx, 6) } as React.CSSProperties}
                    className={`t-stagger-item group rounded-2xl erth-glass erth-3d-card overflow-hidden flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'ring-2 ring-[#FF8A00] border-[#FF8A00]'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedEventId(evt.id)}
                      className="text-start cursor-pointer flex-1 flex flex-col"
                    >
                      <div className="relative h-48 w-full bg-[#012041] overflow-hidden">
                        <SafeImage
                          src={evt.image}
                          alt={isAr ? evt.title.ar : evt.title.en}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#012041]/90 via-transparent to-transparent" />
                        <div
                          className={`absolute top-3.5 ${
                            isAr ? 'left-3.5' : 'right-3.5'
                          } rounded-xl erth-btn-vibrant px-3 py-1.5 text-center tabular-nums`}
                        >
                          <div className="text-lg font-extrabold leading-none">{evt.day}</div>
                          <div className="text-[11px] font-semibold mt-0.5">
                            {isAr ? evt.month.ar : evt.month.en}
                          </div>
                          <div className="text-[10px] opacity-90">{evt.year}</div>
                        </div>
                      </div>

                      <div className="p-5 space-y-2.5 flex-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#0877C9]">
                          <span>{isAr ? evt.category.ar : evt.category.en}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              seatsRemaining > 0
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-[#D97400] dark:text-[#FF8A00]'
                            }
                          >
                            {seatsRemaining > 0
                              ? isAr
                                ? 'التسجيل مفتوح'
                                : 'Open'
                              : isAr
                                ? 'مكتمل'
                                : 'Full'}
                          </span>
                        </div>
                        <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors">
                          {isAr ? evt.title.ar : evt.title.en}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed line-clamp-2">
                          {isAr ? evt.description.ar : evt.description.en}
                        </p>

                        <div className="pt-1 space-y-1.5 text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                            <span className="truncate">{isAr ? evt.location.ar : evt.location.en}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">{isAr ? evt.time.ar : evt.time.en}</span>
                          </div>
                        </div>
                      </div>
                    </button>

                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        disabled={isRegistered}
                        onClick={() => handleRegister(evt)}
                        className={`t-learn t-press w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                          isRegistered
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 cursor-default'
                            : 'erth-btn-vibrant'
                        }`}
                      >
                        <span>
                          {isRegistered
                            ? isAr
                              ? 'تم تأكيد تسجيلك'
                              : 'Seat Reserved'
                            : isAr
                              ? 'سجل الآن'
                              : 'Register Now'}
                        </span>
                        {!isRegistered && <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Detail Spotlight Panel (5 cols): Live Selected Event Preview */}
            {activeEvent && (
              <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl erth-glass erth-generative-surface overflow-hidden">
                <div key={activeEvent.id} className="t-view-enter">
                <div className="relative aspect-video bg-[#012041]">
                  <SafeImage
                    src={activeEvent.image}
                    alt={isAr ? activeEvent.title.ar : activeEvent.title.en}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#012041]/92 via-transparent to-transparent" />
                  <div
                    className={`absolute top-4 ${
                      isAr ? 'left-4' : 'right-4'
                    } rounded-xl erth-btn-vibrant px-3.5 py-2 text-center tabular-nums`}
                  >
                    <div className="text-xl font-extrabold leading-none">{activeEvent.day}</div>
                    <div className="text-xs font-semibold mt-0.5">
                      {isAr ? activeEvent.month.ar : activeEvent.month.en}
                    </div>
                    <div className="text-[10px] opacity-90">{activeEvent.year}</div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#D97400] dark:text-[#FF8A00]">
                    <span>{isAr ? activeEvent.category.ar : activeEvent.category.en}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {isAr
                        ? `المقاعد المتبقية: ${Math.max(
                            0,
                            activeEvent.seatsLeft -
                              (registeredEventIds.includes(activeEvent.id) ? 1 : 0)
                          )}`
                        : `Seats remaining: ${Math.max(
                            0,
                            activeEvent.seatsLeft -
                              (registeredEventIds.includes(activeEvent.id) ? 1 : 0)
                          )}`}
                    </span>
                  </div>

                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#012041] dark:text-[#F4F7FB] leading-snug">
                    {isAr ? activeEvent.title.ar : activeEvent.title.en}
                  </h2>

                  <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                    {isAr ? activeEvent.description.ar : activeEvent.description.en}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl erth-glass-subtle p-3.5 flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#FF8A00]/14 dark:bg-[#012041]/70 border border-[#0877C9]/30 text-[#FF8A00] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                          {isAr ? 'المكان' : 'Location'}
                        </p>
                        <p className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                          {isAr ? activeEvent.location.ar : activeEvent.location.en}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl erth-glass-subtle p-3.5 flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#FF8A00]/14 dark:bg-[#012041]/70 border border-[#0877C9]/30 text-[#FF8A00] flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                          {isAr ? 'الوقت' : 'Time'}
                        </p>
                        <p className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] tabular-nums truncate">
                          {isAr ? activeEvent.time.ar : activeEvent.time.en}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={registeredEventIds.includes(activeEvent.id)}
                    onClick={() => handleRegister(activeEvent)}
                    className={`t-learn t-press w-full py-3 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      registeredEventIds.includes(activeEvent.id)
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 cursor-default'
                        : 'erth-btn-vibrant'
                    }`}
                  >
                    <span>
                      {registeredEventIds.includes(activeEvent.id)
                        ? isAr
                          ? 'تم تأكيد تسجيلك'
                          : 'Seat Reserved'
                        : isAr
                          ? 'سجل في هذه الفعالية'
                          : 'Register for This Event'}
                    </span>
                    {!registeredEventIds.includes(activeEvent.id) && (
                      <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
                    )}
                  </button>
                </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
