import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Home,
  Mail,
  MapPin,
  Phone,
  Play,
  Quote,
  Star,
  Target,
  Users,
  X,
} from 'lucide-react';
import { BOARD_MEMBERS, CLUB_CONTACT_INFO, IMAGES } from '../data/clubData';
import { BoardMember, Language, PageId } from '../types';
import { AvatarIllustration, ErthLogo } from '../components/ErthLogo';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

const GALLERY_IMAGES = [
  { src: IMAGES.clubBuilding, ar: 'مقر نادي إرث', en: 'Erth Club Headquarters' },
  { src: IMAGES.workshopSeminar, ar: 'ورش العمل والاجتماعات', en: 'Workshops & Seminars' },
  { src: IMAGES.techAward, ar: 'تكريم الفائزين في المسابقات', en: 'Competition Awards' },
  { src: IMAGES.outdoorTeam, ar: 'لقاءات الحوار المفتوح', en: 'Outdoor Dialogue Sessions' },
];

export const AboutPage: React.FC<AboutPageProps> = ({ language, onNavigate }) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [selectedMember, setSelectedMember] = useState<BoardMember | null>(null);

  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="pb-10">
      {/* Subpage Hero Banner */}
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#021428] border-b border-cyan-400/25">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={isAr ? 'عن نادي إرث' : 'About Erth Club'}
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
            <span className="text-white font-semibold">{isAr ? 'عن النادي' : 'About Us'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#223042]/90 border border-sky-300/25 text-[#f97316] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isAr ? 'عن النادي' : 'About Erth Club'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
                {isAr ? 'نادي إرث .. مساحة تصنع الفرق' : 'Erth Club .. A Space That Makes a Difference'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Top 3-Column Bento Grid: Vision/Mission/Goals | Historical Overview | Gallery + Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Vision, Mission, Goals */}
          <div className="lg:col-span-4 space-y-4 flex flex-col">
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2">
                <Eye className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {isAr ? 'الرؤية' : 'Vision'}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isAr
                  ? 'أن نكون منارة شبابية رائدة في صناعة جيل مبدع وقادر على المساهمة في بناء مجتمع أكثر تميزاً.'
                  : 'To be a leading youth beacon shaping a creative generation capable of building a thriving society.'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2">
                <Target className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {isAr ? 'الرسالة' : 'Mission'}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {isAr
                  ? 'تمكين الشباب وتطوير مهاراتهم من خلال برامج ومبادرات نوعية في مجالات الإبداع والثقافة والابتكار.'
                  : 'Empowering youth and developing their capabilities through quality initiatives in creativity, culture, and innovation.'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <BarChart3 className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {isAr ? 'الأهداف' : 'Objectives'}
                </h2>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-[#f97316] font-bold">·</span>
                  <span>{isAr ? 'تنمية مهارات الشباب ورفع قدراتهم.' : 'Develop youth skills and leadership capacity.'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#f97316] font-bold">·</span>
                  <span>{isAr ? 'إتاحة فرص الإبداع والتميز.' : 'Provide opportunities for creativity and excellence.'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#f97316] font-bold">·</span>
                  <span>{isAr ? 'بناء شبكة علاقات وشراكات مجتمعية.' : 'Build meaningful community networks and partnerships.'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#f97316] font-bold">·</span>
                  <span>{isAr ? 'المساهمة في خدمة المجتمع.' : 'Contribute actively to community service.'}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Historical Overview & Quote */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <FileText className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'نبذة تاريخية عن النادي' : 'Historical Overview'}
                </h2>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-loose">
                {isAr
                  ? 'تأسس نادي إرث في عام 2019م، كمنصة شبابية تهدف إلى صقل المواهب وتنمية القدرات، وتعزيز قيم الإبداع والتواصل والبناء. ومنذ انطلاقته، سعى النادي إلى تقديم برامج نوعية ومبادرات مبتكرة أسهمت في تأهيل الشباب وتمكينهم ليكونوا عناصر فاعلة في مجتمعهم.'
                  : 'Erth Club was founded in 2019 as a youth platform dedicated to cultivating talent, strengthening skills, and fostering creativity, connection, and purposeful action across the community.'}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[#f97316]/45 bg-orange-50/70 dark:bg-[#041d38]/90 p-5 text-center">
              <Quote className="w-6 h-6 text-[#f97316] mx-auto mb-2" />
              <p className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-amber-100 leading-relaxed">
                {isAr
                  ? '«من فكرة صغيرة .. بدأ الحلم، ليصبح واقعاً يصنع الفرق»'
                  : '"From a small idea .. the dream began, becoming a reality that makes a difference"'}
              </p>
            </div>
          </div>

          {/* Club HQ Showcase + Stats */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5 flex flex-col justify-between">
            <div className="grid grid-cols-12 gap-3">
              {/* Main HQ Image */}
              <div className="col-span-8 relative rounded-xl overflow-hidden h-52 bg-[#021428]">
                <SafeImage
                  src={GALLERY_IMAGES[activePhotoIdx].src}
                  alt={isAr ? GALLERY_IMAGES[activePhotoIdx].ar : GALLERY_IMAGES[activePhotoIdx].en}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute top-2.5 right-2.5">
                  <ErthLogo size="sm" />
                </div>

                {/* Prev / Next arrows */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActivePhotoIdx(
                        (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                      )
                    }
                    className="w-7 h-7 rounded-full bg-black/60 text-white hover:bg-[#f97316] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActivePhotoIdx((prev) => (prev + 1) % GALLERY_IMAGES.length)
                    }
                    className="w-7 h-7 rounded-full bg-black/60 text-white hover:bg-[#f97316] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white text-xs font-bold shadow-[0_6px_18px_rgba(249,115,22,0.45)] cursor-pointer"
                >
                  {isAr ? 'معرض الصور' : 'Photo Gallery'}
                </button>
              </div>

              {/* 3 Side Thumbnails */}
              <div className="col-span-4 flex flex-col gap-2">
                {GALLERY_IMAGES.slice(1, 4).map((img, i) => {
                  const realIdx = i + 1;
                  return (
                    <button
                      key={img.ar}
                      type="button"
                      onClick={() => setActivePhotoIdx(realIdx)}
                      className={`relative rounded-lg overflow-hidden flex-1 border transition-all cursor-pointer ${
                        activePhotoIdx === realIdx
                          ? 'border-[#f97316] ring-1 ring-[#f97316]'
                          : 'border-slate-200 dark:border-cyan-400/25 opacity-85 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img.src}
                        alt={isAr ? img.ar : img.en}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Club Metrics Strip */}
            <div className="grid grid-cols-3 gap-3 my-4 pt-4 border-t border-slate-200 dark:border-cyan-400/20 text-center tabular-nums">
              <div className="flex flex-col items-center">
                <Star className="w-5 h-5 text-[#f97316] mb-1" />
                <div className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  5
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'سنوات من العطاء' : 'Years of Impact'}
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Calendar className="w-5 h-5 text-[#f97316] mb-1" />
                <div className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  +20
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'نشاط سنوي' : 'Annual Activities'}
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-5 h-5 text-[#f97316] mb-1" />
                <div className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                  +500
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'عضو نشط' : 'Active Members'}
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="px-5 py-2 rounded-full border border-slate-300 dark:border-cyan-400/35 hover:border-[#f97316] hover:text-[#f97316] text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isAr ? 'اكتشف المزيد' : 'Discover More'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Row: Board & Supervisors | Club Photos & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Board & Supervisors */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#f97316]" />
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'أعضاء الإدارة والمشرفون' : 'Board & Supervisors'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAllMembers((prev) => !prev)}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#f97316] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>
                  {showAllMembers
                    ? isAr
                      ? 'إخفاء التفاصيل'
                      : 'Compact View'
                    : isAr
                      ? 'عرض جميع الأعضاء'
                      : 'View All Members'}
                </span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {BOARD_MEMBERS.map((member, idx) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] dark:hover:bg-[#082d52]/90 p-4 flex flex-col items-center text-center transition-all cursor-pointer"
                >
                  <AvatarIllustration
                    name={isAr ? member.name.ar : member.name.en}
                    gender={member.gender}
                    variant={idx}
                    size="md"
                    className="mb-3"
                  />
                  <h3 className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                    {isAr ? member.name.ar : member.name.en}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#9cb8d4] mt-1">
                    {isAr ? member.role.ar : member.role.en}
                  </p>
                  {showAllMembers && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-2 pt-2 border-t border-slate-200 dark:border-cyan-400/20">
                      {isAr ? member.bio.ar : member.bio.en}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Club Photos & Contact Info */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Camera className="w-5 h-5 text-[#f97316]" />
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {isAr ? 'صور ومعلومات عن النادي' : 'Club Media & Information'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Media preview + thumbnails */}
              <div className="sm:col-span-7 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="relative w-full h-36 rounded-xl overflow-hidden block group cursor-pointer"
                >
                  <SafeImage
                    src={IMAGES.outdoorTeam}
                    alt={isAr ? 'أنشطة نادي إرث' : 'Erth Club Activities'}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#f97316] text-white flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current" />
                    </span>
                  </div>
                </button>
                <div className="grid grid-cols-4 gap-2">
                  {GALLERY_IMAGES.map((img, i) => (
                    <button
                      key={img.ar}
                      type="button"
                      onClick={() => {
                        setActivePhotoIdx(i);
                        setLightboxOpen(true);
                      }}
                      className="h-12 rounded-lg overflow-hidden border border-slate-200 dark:border-cyan-400/25 hover:border-[#f97316] cursor-pointer"
                    >
                      <SafeImage
                        src={img.src}
                        alt={isAr ? img.ar : img.en}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Info Details */}
              <div className="sm:col-span-5 flex flex-col justify-between space-y-2.5 text-xs">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {isAr ? 'الموقع' : 'Location'}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300">
                      {isAr ? CLUB_CONTACT_INFO.location.ar : CLUB_CONTACT_INFO.location.en}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {isAr ? 'ساعات العمل' : 'Hours'}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 tabular-nums">
                      {isAr ? CLUB_CONTACT_INFO.hours.ar : CLUB_CONTACT_INFO.hours.en}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {isAr ? 'التواصل' : 'Phone'}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 font-mono tabular-nums" dir="ltr">
                      {CLUB_CONTACT_INFO.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-[#f97316] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 font-mono">
                      {CLUB_CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="w-full py-2 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white font-bold shadow-[0_6px_20px_rgba(249,115,22,0.45)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{isAr ? 'كل الصور' : 'All Photos'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020c1b]/80 backdrop-blur-md">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/95 dark:bg-gradient-to-b dark:from-[#073058]/95 dark:via-[#052342]/96 dark:to-[#031931]/98 backdrop-blur-2xl overflow-hidden shadow-[0_20px_50px_rgba(2,10,24,0.65),inset_0_1px_0_rgba(56,189,248,0.22)]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-cyan-400/20">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                {isAr
                  ? GALLERY_IMAGES[activePhotoIdx].ar
                  : GALLERY_IMAGES[activePhotoIdx].en}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#082d52] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#021428]">
              <SafeImage
                src={GALLERY_IMAGES[activePhotoIdx].src}
                alt={isAr ? GALLERY_IMAGES[activePhotoIdx].ar : GALLERY_IMAGES[activePhotoIdx].en}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 grid grid-cols-4 gap-3">
              {GALLERY_IMAGES.map((img, i) => (
                <button
                  key={img.ar}
                  type="button"
                  onClick={() => setActivePhotoIdx(i)}
                  className={`h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    i === activePhotoIdx ? 'border-[#f97316]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img.src}
                    alt={isAr ? img.ar : img.en}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Board Member Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020c1b]/75 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/95 dark:bg-gradient-to-b dark:from-[#073058]/95 dark:via-[#052342]/96 dark:to-[#031931]/98 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(2,10,24,0.65),inset_0_1px_0_rgba(56,189,248,0.22)] text-center">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#082d52] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <AvatarIllustration
              name={isAr ? selectedMember.name.ar : selectedMember.name.en}
              gender={selectedMember.gender}
              size="lg"
              className="mx-auto mb-4"
            />
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {isAr ? selectedMember.name.ar : selectedMember.name.en}
            </h3>
            <p className="text-sm font-semibold text-[#f97316] mt-1">
              {isAr ? selectedMember.role.ar : selectedMember.role.en}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
              {isAr ? selectedMember.bio.ar : selectedMember.bio.en}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedMember(null);
                onNavigate('contact');
              }}
              className="mt-6 px-6 py-2 rounded-full bg-[#f97316] hover:bg-[#ff7f24] text-white text-xs font-bold shadow-[0_6px_22px_rgba(249,115,22,0.45)] cursor-pointer"
            >
              {isAr ? 'التواصل مع الإدارة' : 'Contact Leadership'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
