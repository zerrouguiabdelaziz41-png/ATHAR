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
import { BoardMember, ClubMemberRecord, Language, PageId } from '../types';
import { AvatarIllustration, ErthLogo } from '../components/ErthLogo';
import { MotionModal } from '../components/MotionModal';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  language: Language;
  members?: ClubMemberRecord[];
  activitiesCount?: number;
  onNavigate: (page: PageId) => void;
}

const GALLERY_IMAGES = [
  { src: IMAGES.clubBuilding, ar: 'مقر نادي إرث', en: 'Erth Club Headquarters' },
  { src: IMAGES.workshopSeminar, ar: 'ورش العمل والاجتماعات', en: 'Workshops & Seminars' },
  { src: IMAGES.techAward, ar: 'تكريم الفائزين في المسابقات', en: 'Competition Awards' },
  { src: IMAGES.outdoorTeam, ar: 'لقاءات الحوار المفتوح', en: 'Outdoor Dialogue Sessions' },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  language,
  members = [],
  activitiesCount = 0,
  onNavigate,
}) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [selectedMember, setSelectedMember] = useState<BoardMember | null>(null);
  const [cachedMember, setCachedMember] = useState<BoardMember | null>(null);

  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const displayedMember = selectedMember || cachedMember;

  const leadershipList: BoardMember[] = [
    ...BOARD_MEMBERS,
    ...members
      .filter((m) => m.role === 'admin' || m.role === 'supervisor')
      .map((m) => ({
        id: m.id,
        name: m.name,
        role:
          m.role === 'admin'
            ? { ar: 'إدارة النادي', en: 'Club Administration' }
            : { ar: `مشرف — ${m.committee.ar}`, en: `Supervisor — ${m.committee.en}` },
        gender: m.gender,
        bio: {
          ar: m.bio || m.committee.ar,
          en: m.bio || m.committee.en,
        },
      })),
  ];

  return (
    <div className="pb-10">
      {/* Subpage Hero Banner */}
      <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={isAr ? 'عن نادي إرث' : 'About Erth Club'}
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
            <span className="text-[#FF8A00] font-semibold">{isAr ? 'عن النادي' : 'About Us'}</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] erth-3d-icon flex items-center justify-center shrink-0 mt-1">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F4F7FB]">
                {isAr ? 'عن النادي' : 'About Erth Club'}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm text-[#AFC4D8] mt-1.5">
                {isAr ? 'نادي إرث .. مساحة تصنع الفرق' : 'Erth Club .. A Space That Makes a Difference'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Top 3-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Vision, Mission, Goals */}
          <div className="lg:col-span-4 space-y-4 flex flex-col">
            <div className="rounded-2xl erth-glass erth-3d-card p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2">
                <Eye className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'الرؤية' : 'Vision'}
                </h2>
              </div>
              <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                {isAr
                  ? 'أن نكون منارة شبابية رائدة في صناعة جيل مبدع وقادر على المساهمة في بناء مجتمع أكثر تميزاً.'
                  : 'To be a leading youth beacon shaping a creative generation capable of building a thriving society.'}
              </p>
            </div>

            <div className="rounded-2xl erth-glass erth-3d-card p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2">
                <Target className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'الرسالة' : 'Mission'}
                </h2>
              </div>
              <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                {isAr
                  ? 'تمكين الشباب وتطوير مهاراتهم من خلال برامج ومبادرات نوعية في مجالات الإبداع والثقافة والابتكار.'
                  : 'Empowering youth and developing their capabilities through quality initiatives in creativity, culture, and innovation.'}
              </p>
            </div>

            <div className="rounded-2xl erth-glass erth-3d-card p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <BarChart3 className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'الأهداف' : 'Objectives'}
                </h2>
              </div>
              <ul className="space-y-2 text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'تنمية مهارات الشباب ورفع قدراتهم.' : 'Develop youth skills and leadership capacity.'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'إتاحة فرص الإبداع والتميز.' : 'Provide opportunities for creativity and excellence.'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'بناء شبكة علاقات وشراكات مجتمعية.' : 'Build meaningful community networks and partnerships.'}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#FF8A00] shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'المساهمة في خدمة المجتمع.' : 'Contribute actively to community service.'}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Historical Overview & Quote */}
          <div className="lg:col-span-4 rounded-2xl erth-glass erth-3d-card erth-generative-surface p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <FileText className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'نبذة تاريخية عن النادي' : 'Historical Overview'}
                </h2>
              </div>

              <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-loose">
                {isAr
                  ? 'تأسس نادي إرث في عام 2026م، كمنصة شبابية تهدف إلى صقل المواهب وتنمية القدرات، وتعزيز قيم الإبداع والتواصل والبناء. ومنذ انطلاقته، سعى النادي إلى تقديم برامج نوعية ومبادرات مبتكرة أسهمت في تأهيل الشباب وتمكينهم ليكونوا عناصر فاعلة في مجتمعهم.'
                  : 'Erth Club was founded in 2026 as a youth platform dedicated to cultivating talent, strengthening skills, and fostering creativity, connection, and purposeful action across the community.'}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-[#FF8A00]/45 bg-[#FF8A00]/10 dark:bg-[#012041]/65 backdrop-blur-md p-5 text-center shadow-[0_10px_28px_rgba(255,138,0,0.12)]">
              <Quote className="w-6 h-6 text-[#FF8A00] mx-auto mb-2" />
              <p className="font-display font-bold text-base sm:text-lg text-[#012041] dark:text-[#F4F7FB] leading-relaxed">
                {isAr
                  ? '«من فكرة صغيرة .. بدأ الحلم، ليصبح واقعاً يصنع الفرق»'
                  : '"From a small idea .. the dream began, becoming a reality that makes a difference"'}
              </p>
            </div>
          </div>

          {/* Club HQ Showcase + Stats */}
          <div className="lg:col-span-4 rounded-2xl erth-glass erth-3d-card p-5 flex flex-col justify-between">
            <div className="grid grid-cols-12 gap-3">
              {/* Main HQ Image */}
              <div className="col-span-8 relative rounded-xl erth-3d-frame overflow-hidden h-52 bg-[#012041] border border-[#0877C9]/35">
                <SafeImage
                  key={GALLERY_IMAGES[activePhotoIdx].src}
                  src={GALLERY_IMAGES[activePhotoIdx].src}
                  alt={isAr ? GALLERY_IMAGES[activePhotoIdx].ar : GALLERY_IMAGES[activePhotoIdx].en}
                  className="w-full h-full object-cover t-view-enter"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012041]/88 via-transparent to-transparent" />

                <div className="absolute top-2.5 end-2.5">
                  <ErthLogo size="sm" />
                </div>

                {/* Prev / Next arrows */}
                <div className="absolute bottom-3 start-3 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isAr ? 'الصورة السابقة' : 'Previous photo'}
                    onClick={() =>
                      setActivePhotoIdx(
                        (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                      )
                    }
                    className="t-press w-10 h-10 rounded-full bg-[#012B54]/85 backdrop-blur-md border border-[#0877C9]/45 text-[#F4F7FB] hover:bg-[#FF8A00] hover:border-[#FF8A00] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {isAr ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    aria-label={isAr ? 'الصورة التالية' : 'Next photo'}
                    onClick={() =>
                      setActivePhotoIdx((prev) => (prev + 1) % GALLERY_IMAGES.length)
                    }
                    className="t-press w-10 h-10 rounded-full bg-[#012B54]/85 backdrop-blur-md border border-[#0877C9]/45 text-[#F4F7FB] hover:bg-[#FF8A00] hover:border-[#FF8A00] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="t-press absolute bottom-3 end-3 px-3.5 py-2 rounded-full erth-btn-vibrant text-xs font-bold cursor-pointer"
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
                      aria-label={isAr ? img.ar : img.en}
                      onClick={() => setActivePhotoIdx(realIdx)}
                      className={`t-press relative rounded-lg overflow-hidden flex-1 border transition-all cursor-pointer ${
                        activePhotoIdx === realIdx
                          ? 'border-[#FF8A00] ring-1 ring-[#FF8A00]'
                          : 'border-[#0877C9]/30 opacity-85 hover:opacity-100'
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
            <div className="grid grid-cols-3 gap-3 my-4 pt-4 border-t border-[#0877C9]/25 text-center tabular-nums">
              <div className="flex flex-col items-center">
                <Star className="w-5 h-5 text-[#FF8A00] mb-1" />
                <div className="font-display font-extrabold text-2xl erth-text-gradient-brand">
                  2026
                </div>
                <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr ? 'سنة التأسيس' : 'Founded Year'}
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Calendar className="w-5 h-5 text-[#FF8A00] mb-1" />
                <div className="font-display font-extrabold text-2xl erth-text-gradient-brand">
                  {activitiesCount}
                </div>
                <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr ? 'برنامج ونشاط' : 'Club Programs'}
                </div>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-5 h-5 text-[#0877C9] mb-1" />
                <div className="font-display font-extrabold text-2xl erth-text-gradient-brand">
                  {members.length}
                </div>
                <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr ? 'عضو مسجل' : 'Registered Members'}
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="t-learn t-press px-5 py-2 rounded-full border border-[#FF8A00]/75 erth-glass-subtle text-[#012041] dark:text-[#F4F7FB] hover:bg-[#FF8A00] hover:text-[#F4F7FB] hover:border-[#FF8A00] text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{isAr ? 'اكتشف المزيد' : 'Discover More'}</span>
                <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Row: Board & Supervisors | Club Photos & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Board & Supervisors */}
          <div className="lg:col-span-7 rounded-2xl erth-glass p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#FF8A00]" />
                <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'أعضاء الإدارة والمشرفون' : 'Board & Supervisors'}
                </h2>
              </div>
              {leadershipList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllMembers((prev) => !prev)}
                  className="t-learn t-press text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer"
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
                  <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
                </button>
              )}
            </div>

            {leadershipList.length === 0 ? (
              <div className="flex-1 rounded-xl border border-dashed border-[#0877C9]/35 bg-[#FFFFFF]/60 dark:bg-[#012041]/55 p-8 flex flex-col items-center justify-center text-center gap-3">
                <Users className="w-8 h-8 text-[#0877C9]" />
                <p className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr
                    ? 'لم تُضف بيانات أعضاء الإدارة والمشرفين بعد.'
                    : 'No board or supervisor profiles have been added yet.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {leadershipList.map((member, idx) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      setCachedMember(member);
                      setSelectedMember(member);
                    }}
                    style={{ '--stagger-index': Math.min(idx, 7) } as React.CSSProperties}
                    className="t-stagger-item t-press rounded-xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] dark:hover:bg-[#012B54] p-4 flex flex-col items-center text-center cursor-pointer"
                  >
                    <AvatarIllustration
                      name={isAr ? member.name.ar : member.name.en}
                      gender={member.gender}
                      variant={idx}
                      size="md"
                      className="mb-3"
                    />
                    <h3 className="font-display font-bold text-xs sm:text-sm text-[#012041] dark:text-[#F4F7FB] leading-snug">
                      {isAr ? member.name.ar : member.name.en}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#D97400] dark:text-[#FF8A00] mt-1">
                      {isAr ? member.role.ar : member.role.en}
                    </p>
                    {showAllMembers && (
                      <p className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] mt-2 pt-2 border-t border-[#0877C9]/20 t-view-enter">
                        {isAr ? member.bio.ar : member.bio.en}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Club Photos & Contact Info */}
          <div className="lg:col-span-5 rounded-2xl erth-glass p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Camera className="w-5 h-5 text-[#FF8A00]" />
              <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                {isAr ? 'صور ومعلومات عن النادي' : 'Club Media & Information'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              {/* Media preview + thumbnails */}
              <div className="sm:col-span-7 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={isAr ? 'فتح معرض صور النادي' : 'Open club photo gallery'}
                  className="t-press relative w-full h-36 rounded-xl overflow-hidden block group cursor-pointer border border-[#0877C9]/35"
                >
                  <SafeImage
                    src={IMAGES.outdoorTeam}
                    alt={isAr ? 'أنشطة نادي إرث' : 'Erth Club Activities'}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#012041]/35 group-hover:bg-[#012041]/15 transition-colors flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-[#FF8A00] text-[#F4F7FB] flex items-center justify-center shadow-lg border border-[#F4F7FB]/35">
                      <Play className="w-5 h-5 fill-current" />
                    </span>
                  </div>
                </button>
                <div className="grid grid-cols-4 gap-2">
                  {GALLERY_IMAGES.map((img, i) => (
                    <button
                      key={img.ar}
                      type="button"
                      aria-label={isAr ? img.ar : img.en}
                      onClick={() => {
                        setActivePhotoIdx(i);
                        setLightboxOpen(true);
                      }}
                      className="t-press h-12 rounded-lg overflow-hidden border border-[#0877C9]/30 hover:border-[#FF8A00] cursor-pointer"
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
              <div className="sm:col-span-5 flex flex-col justify-between space-y-2 text-xs">
                <div className="rounded-xl erth-glass-subtle px-3 py-2 flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'مقر النادي' : 'Headquarters'}
                    </div>
                    <div className="text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? CLUB_CONTACT_INFO.location.ar : CLUB_CONTACT_INFO.location.en}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl erth-glass-subtle px-3 py-2 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'ساعات العمل' : 'Hours'}
                    </div>
                    <div className="text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                      {isAr ? CLUB_CONTACT_INFO.hours.ar : CLUB_CONTACT_INFO.hours.en}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl erth-glass-subtle px-3 py-2 flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'التواصل' : 'Phone'}
                    </div>
                    <div className="text-[#3E5C7A] dark:text-[#AFC4D8] font-mono tabular-nums" dir="ltr">
                      {CLUB_CONTACT_INFO.phone}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl erth-glass-subtle px-3 py-2 flex items-start gap-2 min-w-0">
                  <Mail className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </div>
                    <div className="text-[#3E5C7A] dark:text-[#AFC4D8] font-mono [overflow-wrap:anywhere]">
                      {CLUB_CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="t-learn t-press w-full py-2 rounded-full erth-btn-vibrant font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{isAr ? 'كل الصور' : 'All Photos'}</span>
                  <ArrowIcon className="w-3.5 h-3.5 t-learn-arrow" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      <MotionModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        ariaLabelledBy="about-lightbox-title"
        maxWidthClass="max-w-3xl"
        panelClassName="overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#0877C9]/25">
          <h3 id="about-lightbox-title" className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
            {isAr
              ? GALLERY_IMAGES[activePhotoIdx].ar
              : GALLERY_IMAGES[activePhotoIdx].en}
          </h3>
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="t-press w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-[#012041]">
          <SafeImage
            key={GALLERY_IMAGES[activePhotoIdx].src}
            src={GALLERY_IMAGES[activePhotoIdx].src}
            alt={isAr ? GALLERY_IMAGES[activePhotoIdx].ar : GALLERY_IMAGES[activePhotoIdx].en}
            className="w-full h-full object-cover t-view-enter"
          />
        </div>
        <div className="p-4 grid grid-cols-4 gap-3">
          {GALLERY_IMAGES.map((img, i) => (
            <button
              key={img.ar}
              type="button"
              onClick={() => setActivePhotoIdx(i)}
              aria-label={isAr ? img.ar : img.en}
              className={`t-press h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                i === activePhotoIdx ? 'border-[#FF8A00]' : 'border-transparent opacity-70 hover:opacity-100'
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
      </MotionModal>

      {/* Board Member Modal */}
      <MotionModal
        isOpen={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        ariaLabelledBy="about-member-title"
        maxWidthClass="max-w-md"
        panelClassName="p-6 text-center"
      >
        {displayedMember && (
          <>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="t-press w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <AvatarIllustration
              name={isAr ? displayedMember.name.ar : displayedMember.name.en}
              gender={displayedMember.gender}
              size="lg"
              className="mx-auto mb-4"
            />
            <h3 id="about-member-title" className="font-display font-bold text-xl text-[#012041] dark:text-[#F4F7FB]">
              {isAr ? displayedMember.name.ar : displayedMember.name.en}
            </h3>
            <p className="text-sm font-semibold text-[#D97400] dark:text-[#FF8A00] mt-1">
              {isAr ? displayedMember.role.ar : displayedMember.role.en}
            </p>
            <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-4 leading-relaxed">
              {isAr ? displayedMember.bio.ar : displayedMember.bio.en}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedMember(null);
                onNavigate('contact');
              }}
              className="t-press mt-6 px-6 py-2.5 rounded-full erth-btn-vibrant text-xs font-bold cursor-pointer"
            >
              {isAr ? 'التواصل مع الإدارة' : 'Contact Leadership'}
            </button>
          </>
        )}
      </MotionModal>
    </div>
  );
};
