import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Users,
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
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const handleRegister = (evt: ClubEvent) => {
    onRegisterEvent(evt.id);
    setConfirmEventName(isAr ? evt.title.ar : evt.title.en);
    window.setTimeout(() => setConfirmEventName(null), 4000);
  };

  return (
    <div className="pb-10">
      {/* Subpage Banner */}
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#021428] border-b border-cyan-400/25">
        <SafeImage
          src={IMAGES.campEvent}
          alt={isAr ? 'فعاليات نادي إرث' : 'Erth Club Events'}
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
            <span className="text-white font-semibold">{isAr ? 'الفعاليات' : 'Events'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#223042]/90 border border-sky-300/25 text-[#f97316] flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isAr ? 'الفعاليات القادمة' : 'Upcoming Events'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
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
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>
              {isAr
                ? `تم تأكيد حجز مقعدك في "${confirmEventName}" بنجاح.`
                : `Your seat for "${confirmEventName}" has been reserved!`}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {events.map((evt) => {
            const isRegistered = registeredEventIds.includes(evt.id);
            return (
              <article
                key={evt.id}
                className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 bg-[#021428]">
                    <SafeImage
                      src={evt.image}
                      alt={isAr ? evt.title.ar : evt.title.en}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div
                      className={`absolute top-4 ${
                        isAr ? 'left-4' : 'right-4'
                      } rounded-xl bg-[#f97316] text-white px-3.5 py-2 text-center shadow-lg tabular-nums`}
                    >
                      <div className="text-xl font-extrabold leading-none">{evt.day}</div>
                      <div className="text-xs font-semibold mt-0.5">
                        {isAr ? evt.month.ar : evt.month.en}
                      </div>
                      <div className="text-[10px] opacity-90">{evt.year}</div>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-xs font-bold text-[#f97316]">
                      {isAr ? evt.category.ar : evt.category.en}
                    </div>
                    <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                      {isAr ? evt.title.ar : evt.title.en}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {isAr ? evt.description.ar : evt.description.en}
                    </p>

                    <div className="pt-2 space-y-2 text-xs text-slate-500 dark:text-[#9cb8d4]">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#f97316] shrink-0" />
                        <span>{isAr ? evt.location.ar : evt.location.en}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#f97316] shrink-0" />
                        <span className="tabular-nums">{isAr ? evt.time.ar : evt.time.en}</span>
                      </div>
                      <div className="flex items-center gap-2 tabular-nums">
                        <Users className="w-4 h-4 text-[#f97316] shrink-0" />
                        <span>
                          {isAr
                            ? `المقاعد المتبقية: ${Math.max(0, evt.seatsLeft - (isRegistered ? 1 : 0))}`
                            : `Seats remaining: ${Math.max(0, evt.seatsLeft - (isRegistered ? 1 : 0))}`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    disabled={isRegistered}
                    onClick={() => handleRegister(evt)}
                    className={`w-full py-3 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isRegistered
                        ? 'bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 cursor-default'
                        : 'bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_24px_rgba(249,115,22,0.45)]'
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
                    {!isRegistered && <ArrowIcon className="w-4 h-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
