import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  Bike,
  BookOpen,
  Brain,
  Brush,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code,
  Compass,
  Cpu,
  Feather,
  FileText,
  Flag,
  Globe,
  GraduationCap,
  Handshake,
  Heart,
  Home,
  Info,
  Laptop,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  Mic,
  Palette,
  PenLine,
  Phone,
  Recycle,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Tent,
  Trophy,
  User,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { ACTIVITY_CATEGORIES, IMAGES } from '../data/clubData';
import {
  ActivityCategoryId,
  ClubActivity,
  Language,
  PageId,
} from '../types';
import { MotionModal } from '../components/MotionModal';
import { SafeImage } from '../components/SafeImage';
import { scrollToTopSmooth } from '../utils/motion';

interface ActivityRegistrationPayload {
  fullName?: string;
  age?: string;
  phone?: string;
  email?: string;
  gender?: 'male' | 'female';
  educationStage?: string;
  interests?: string;
  notes?: string;
  avatarDataUrl?: string;
}

interface ActivitiesPageProps {
  language: Language;
  activities: ClubActivity[];
  selectedCategory: ActivityCategoryId | 'all';
  onSelectCategory: (cat: ActivityCategoryId | 'all') => void;
  enrolledActivityIds: string[];
  onEnrollActivity: (activity: ClubActivity, details?: ActivityRegistrationPayload) => void;
  onNavigate: (page: PageId) => void;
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

const ACTIVITY_ICONS: Record<
  NonNullable<ClubActivity['iconName']>,
  React.ComponentType<{ className?: string }>
> = {
  book: BookOpen,
  users: Users,
  message: MessageSquare,
  brain: Brain,
  heart: Heart,
  leaf: Leaf,
  camera: Camera,
  compass: Compass,
  palette: Palette,
  trophy: Trophy,
  laptop: Laptop,
  handshake: Handshake,
  shield: ShieldCheck,
  brush: Brush,
  sparkles: Sparkles,
  feather: Feather,
  activity: Activity,
  bike: Bike,
  award: Award,
  code: Code,
  cpu: Cpu,
  recycle: Recycle,
  sprout: Sprout,
  globe: Globe,
  mic: Mic,
  video: Video,
  megaphone: Megaphone,
  tent: Tent,
  flag: Flag,
};

const AGE_OPTIONS = Array.from({ length: 14 }, (_, i) => String(12 + i));

const CATEGORY_TITLES: Record<ActivityCategoryId, { ar: string; en: string }> = {
  volunteer: { ar: 'الأنشطة التطوعية', en: 'Volunteer Activities' },
  art: { ar: 'الأنشطة الفنية', en: 'Art Activities' },
  cultural: { ar: 'الأنشطة الثقافية', en: 'Cultural Activities' },
  sports: { ar: 'الأنشطة الرياضية', en: 'Sports Activities' },
  tech: { ar: 'الأنشطة التقنية', en: 'Technology Activities' },
  environmental: { ar: 'الأنشطة البيئية', en: 'Environmental Activities' },
  media: { ar: 'الأنشطة الإعلامية', en: 'Media Activities' },
  social: { ar: 'الأنشطة الاجتماعية', en: 'Social Activities' },
  scouting: { ar: 'الأنشطة الكشفية', en: 'Scouting Activities' },
};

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
  const [viewMode, setViewMode] = useState<'browse' | 'detail' | 'register'>('browse');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  // Activity registration form state (Screen 3)
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'' | 'male' | 'female'>('');
  const [educationStage, setEducationStage] = useState('');
  const [interests, setInterests] = useState('');
  const [notes, setNotes] = useState('');
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | null>(null);
  const [avatarFileName, setAvatarFileName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [shakeValidation, setShakeValidation] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isAr = language === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const ChevronNav = isAr ? ChevronLeft : ChevronRight;

  const triggerShake = () => {
    setShakeValidation(false);
    window.requestAnimationFrame(() => {
      setShakeValidation(true);
      window.setTimeout(() => setShakeValidation(false), 320);
    });
  };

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

  const activeActivity = useMemo(() => {
    if (!selectedActivityId) return null;
    return activities.find((a) => a.id === selectedActivityId) || null;
  }, [activities, selectedActivityId]);

  const activeActivityCategoryMeta = activeActivity
    ? ACTIVITY_CATEGORIES.find((c) => c.id === activeActivity.category)
    : undefined;

  const openActivityDetail = (act: ClubActivity) => {
    setSelectedActivityId(act.id);
    setActiveGalleryIdx(0);
    setFormError('');
    setSubmittedNotice(null);
    setViewMode('detail');
    scrollToTopSmooth();
  };

  const openActivityRegister = () => {
    setFormError('');
    setSubmittedNotice(null);
    setViewMode('register');
    scrollToTopSmooth();
  };

  const handleCategoryChange = (cat: ActivityCategoryId | 'all') => {
    onSelectCategory(cat);
    setSelectedActivityId(null);
    setSearchQuery('');
    setViewMode('browse');
    scrollToTopSmooth();
  };

  const handleFileSelected = (file: File | undefined | null) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setFormError(
        isAr
          ? 'يرجى اختيار صورة بصيغة PNG أو JPG فقط.'
          : 'Please upload a PNG or JPG image only.'
      );
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFormError(
        isAr
          ? 'الحد الأقصى لحجم الصورة الشخصية هو 2MB.'
          : 'Maximum allowed image size is 2MB.'
      );
      return;
    }
    setFormError('');
    setAvatarFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeActivity) return;

    if (!fullName.trim() || !age || !phone.trim() || !email.trim() || !gender) {
      setFormError(
        isAr
          ? 'يرجى تعبئة الحقول المطلوبة: الاسم الكامل، العمر، رقم الهاتف، البريد الإلكتروني، والجنس.'
          : 'Please complete all required fields: full name, age, phone, email, and gender.'
      );
      triggerShake();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      triggerShake();
      return;
    }
    if (!acceptedTerms) {
      setFormError(
        isAr
          ? 'يرجى الموافقة على الشروط والأحكام وسياسة الخصوصية لإتمام التسجيل.'
          : 'Please agree to the terms, conditions, and privacy policy to complete registration.'
      );
      triggerShake();
      return;
    }

    setFormError('');
    onEnrollActivity(activeActivity, {
      fullName: fullName.trim(),
      age,
      phone: phone.trim(),
      email: email.trim(),
      gender,
      educationStage: educationStage || undefined,
      interests: interests.trim() || undefined,
      notes: notes.trim() || undefined,
      avatarDataUrl: avatarDataUrl || undefined,
    });

    setSubmittedNotice(isAr ? activeActivity.title.ar : activeActivity.title.en);
    setFullName('');
    setAge('');
    setPhone('');
    setEmail('');
    setGender('');
    setEducationStage('');
    setInterests('');
    setNotes('');
    setAvatarDataUrl(null);
    setAvatarFileName('');
  };

  const getActivityTitleFormatted = (act: ClubActivity) => {
    const raw = isAr ? act.title.ar : act.title.en;
    if (isAr) {
      return raw.startsWith('نشاط') ||
        raw.startsWith('مبادرة') ||
        raw.startsWith('استوديو') ||
        raw.startsWith('الفرقة') ||
        raw.startsWith('مرسم') ||
        raw.startsWith('دوري') ||
        raw.startsWith('ملتقى') ||
        raw.startsWith('نادي') ||
        raw.startsWith('ورشة') ||
        raw.startsWith('مختبر') ||
        raw.startsWith('قوافل') ||
        raw.startsWith('بودكاست') ||
        raw.startsWith('مخيمات') ||
        raw.startsWith('أمسيات') ||
        raw.startsWith('مسارات')
        ? raw
        : `نشاط ${raw}`;
    }
    return raw;
  };

  // ============================================================================
  // VIEW 3: ACTIVITY REGISTRATION FORM
  // ============================================================================
  if (viewMode === 'register' && activeActivity) {
    const CatIcon = CATEGORY_ICONS[activeActivity.category] || BookOpen;
    const isAlreadyEnrolled = enrolledActivityIds.includes(activeActivity.id);

    return (
      <div key={`view-register-${activeActivity.id}`} className="pb-12 t-view-enter">
        {/* Hero Banner */}
        <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
          <SafeImage
            src={IMAGES.heroSunset}
            alt={isAr ? activeActivity.title.ar : activeActivity.title.en}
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

          <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#AFC4D8] mb-3">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{isAr ? 'الرئيسية' : 'Home'}</span>
              </button>
              <span aria-hidden="true">/</span>
              {activeActivityCategoryMeta && (
                <>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(activeActivity.category)}
                    className="hover:text-[#FF8A00] cursor-pointer transition-colors"
                  >
                    {isAr
                      ? CATEGORY_TITLES[activeActivity.category].ar
                      : CATEGORY_TITLES[activeActivity.category].en}
                  </button>
                  <span aria-hidden="true">/</span>
                </>
              )}
              <button
                type="button"
                onClick={() => setViewMode('detail')}
                className="hover:text-[#FF8A00] cursor-pointer transition-colors"
              >
                {isAr ? activeActivity.title.ar : activeActivity.title.en}
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#FF8A00] font-semibold">
                {isAr ? 'تسجيل في النشاط' : 'Activity Registration'}
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] flex items-center justify-center shrink-0 erth-3d-icon">
                <CatIcon className="w-7 h-7" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F4F7FB] drop-shadow-sm">
                  {getActivityTitleFormatted(activeActivity)}
                </h1>
                <p className="text-sm text-[#AFC4D8] mt-1">
                  {activeActivity.tagline
                    ? isAr
                      ? activeActivity.tagline.ar
                      : activeActivity.tagline.en
                    : isAr
                      ? activeActivity.description.ar
                      : activeActivity.description.en}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Glass Split Container */}
        <div className="-mt-6 relative z-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl erth-glass erth-generative-surface p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Right Column in RTL: Activity Details Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-[#0877C9]/30 h-48 bg-[#012041] erth-3d-frame">
                  <SafeImage
                    src={activeActivity.image}
                    alt={isAr ? activeActivity.title.ar : activeActivity.title.en}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-[#0877C9]/25">
                    <div className="w-8 h-8 rounded-full border border-[#FF8A00]/45 bg-[#FF8A00]/15 dark:bg-[#012041]/60 text-[#FF8A00] flex items-center justify-center shrink-0 erth-3d-icon">
                      <Info className="w-4 h-4" />
                    </div>
                    <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'تفاصيل النشاط' : 'Activity Details'}
                    </h2>
                  </div>

                  <div className="divide-y divide-[#0877C9]/20 text-sm">
                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-bold text-[#012041] dark:text-[#F4F7FB] shrink-0">
                        <Users className="w-4 h-4 text-[#FF8A00]" />
                        <span>{isAr ? 'الفئة العمرية' : 'Age Group'}</span>
                      </span>
                      <span className="text-[#3E5C7A] dark:text-[#AFC4D8] text-end tabular-nums">
                        {activeActivity.ageGroup
                          ? isAr
                            ? activeActivity.ageGroup.ar
                            : activeActivity.ageGroup.en
                          : isAr
                            ? 'من 12 إلى 18 سنة'
                            : '12 to 18 Years'}
                      </span>
                    </div>

                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-bold text-[#012041] dark:text-[#F4F7FB] shrink-0">
                        <MapPin className="w-4 h-4 text-[#FF8A00]" />
                        <span>{isAr ? 'المكان' : 'Location'}</span>
                      </span>
                      <span className="text-[#3E5C7A] dark:text-[#AFC4D8] text-end">
                        {isAr ? activeActivity.location.ar : activeActivity.location.en}
                      </span>
                    </div>

                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-bold text-[#012041] dark:text-[#F4F7FB] shrink-0">
                        <Calendar className="w-4 h-4 text-[#FF8A00]" />
                        <span>{isAr ? 'المواعيد' : 'Schedule'}</span>
                      </span>
                      <span className="text-[#3E5C7A] dark:text-[#AFC4D8] text-end tabular-nums">
                        {isAr ? activeActivity.schedule.ar : activeActivity.schedule.en}
                      </span>
                    </div>

                    <div className="py-3.5 flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-bold text-[#012041] dark:text-[#F4F7FB] shrink-0">
                        <User className="w-4 h-4 text-[#FF8A00]" />
                        <span>{isAr ? 'المشرف على النشاط' : 'Supervisor'}</span>
                      </span>
                      <span className="text-[#3E5C7A] dark:text-[#AFC4D8] text-end">
                        {isAr ? activeActivity.supervisor.ar : activeActivity.supervisor.en}
                      </span>
                    </div>

                    <div className="py-3.5 space-y-1.5">
                      <div className="inline-flex items-center gap-2 font-bold text-[#012041] dark:text-[#F4F7FB]">
                        <FileText className="w-4 h-4 text-[#FF8A00]" />
                        <span>{isAr ? 'وصف النشاط' : 'Description'}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                        {isAr ? activeActivity.description.ar : activeActivity.description.en}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Lightbulb Verification Callout */}
                <div className="rounded-2xl erth-glass-subtle p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#FF8A00] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                    {isAr
                      ? 'بعد إتمام التسجيل سيتم مراجعة بياناتك والتواصل معك عبر البريد الإلكتروني أو رقم الهاتف لتأكيد مشاركتك في النشاط.'
                      : 'After registration, our team will review your details and contact you via email or phone to confirm your seat.'}
                  </p>
                </div>
              </div>

              {/* Left Column in RTL: Activity Registration Form */}
              <div className="lg:col-span-8">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#0877C9]/25 mb-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center shrink-0 mt-0.5 erth-3d-icon">
                      <UserPlus className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#012041] dark:text-[#F4F7FB]">
                        {isAr
                          ? `استمارة تسجيل في ${getActivityTitleFormatted(activeActivity)}`
                          : `Registration Form — ${activeActivity.title.en}`}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-1">
                        {isAr
                          ? 'يرجى تعبئة البيانات التالية لإتمام عملية التسجيل في النشاط'
                          : 'Please complete the following information to finalize your activity registration'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewMode('detail')}
                    className="text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] shrink-0 cursor-pointer transition-colors"
                  >
                    {isAr ? 'العودة للتفاصيل' : 'Back to Details'}
                  </button>
                </div>

                {submittedNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="t-toast-enter mb-5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-emerald-800 dark:text-emerald-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>
                        {isAr
                          ? `تم تأكيد إرسال طلب التسجيل في "${submittedNotice}" بنجاح!`
                          : `Your registration request for "${submittedNotice}" has been submitted!`}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('account')}
                      className="t-press text-xs font-bold underline cursor-pointer whitespace-nowrap"
                    >
                      {isAr ? 'عرض طلباتي' : 'View My Requests'}
                    </button>
                  </div>
                )}

                {isAlreadyEnrolled && !submittedNotice && (
                  <div className="mb-5 rounded-xl border border-[#0877C9]/40 bg-[#0877C9]/12 px-4 py-3 text-xs sm:text-sm text-[#012041] dark:text-[#AFC4D8]">
                    {isAr
                      ? 'لديك طلب تسجيل مسجل مسبقاً في هذا النشاط، ويمكنك إرسال طلب جديد أو متابعة حالة طلبك من بوابة الحساب.'
                      : 'You already have an active registration for this activity; you may submit another entry or check status in your Account Portal.'}
                  </div>
                )}

                {formError && (
                  <div
                    id="act-form-error"
                    role="alert"
                    aria-live="polite"
                    className="t-toast-enter mb-5 rounded-xl border border-red-500/40 bg-red-500/15 backdrop-blur-md p-3.5 text-sm text-red-700 dark:text-red-200"
                  >
                    {formError}
                  </div>
                )}

                <form onSubmit={handleRegisterSubmit} noValidate className="space-y-4">
                  {/* Row 1: Full Name | Age */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="act-fullname" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <User className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'الاسم الكامل *' : 'Full Name *'}</span>
                      </label>
                      <input
                        id="act-fullname"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(formError) && !fullName.trim()}
                        aria-describedby={formError ? 'act-form-error' : undefined}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder={isAr ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !fullName.trim()
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="act-age" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'العمر *' : 'Age *'}</span>
                      </label>
                      <select
                        id="act-age"
                        required
                        aria-invalid={Boolean(formError) && !age}
                        aria-describedby={formError ? 'act-form-error' : undefined}
                        value={age}
                        onChange={(e) => {
                          setAge(e.target.value);
                          if (formError) setFormError('');
                        }}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !age
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      >
                        <option value="">{isAr ? 'اختر العمر' : 'Select age'}</option>
                        {AGE_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {isAr ? `${yr} سنة` : `${yr} years`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 2: Phone | Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="act-phone" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'رقم الهاتف *' : 'Phone Number *'}</span>
                      </label>
                      <input
                        id="act-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(formError) && !phone.trim()}
                        aria-describedby={formError ? 'act-form-error' : undefined}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder={isAr ? 'أدخل رقم الهاتف' : 'Enter phone number'}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !phone.trim()
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="act-email" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</span>
                      </label>
                      <input
                        id="act-email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(formError) && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
                        aria-describedby={formError ? 'act-form-error' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder={isAr ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Row 3: Gender | Education Stage */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="act-gender" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Users className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'الجنس *' : 'Gender *'}</span>
                      </label>
                      <select
                        id="act-gender"
                        required
                        aria-invalid={Boolean(formError) && !gender}
                        aria-describedby={formError ? 'act-form-error' : undefined}
                        value={gender}
                        onChange={(e) => {
                          setGender(e.target.value as '' | 'male' | 'female');
                          if (formError) setFormError('');
                        }}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !gender
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      >
                        <option value="">{isAr ? 'اختر الجنس' : 'Select gender'}</option>
                        <option value="male">{isAr ? 'ذكر' : 'Male'}</option>
                        <option value="female">{isAr ? 'أنثى' : 'Female'}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="act-stage" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'المرحلة الدراسية' : 'Academic Stage'}</span>
                      </label>
                      <select
                        id="act-stage"
                        value={educationStage}
                        onChange={(e) => setEducationStage(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                      >
                        <option value="">
                          {isAr ? 'اختر المرحلة الدراسية' : 'Select academic stage'}
                        </option>
                        <option value="middle">{isAr ? 'متوسط' : 'Middle School'}</option>
                        <option value="high">{isAr ? 'ثانوي' : 'High School'}</option>
                        <option value="university">{isAr ? 'جامعي' : 'University'}</option>
                        <option value="graduate">{isAr ? 'خريج' : 'Graduate'}</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Experience & Interests | Personal Photo Dropzone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                    <div className="flex flex-col">
                      <label htmlFor="act-interests" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <FileText className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>
                          {isAr
                            ? 'الخبرات والاهتمامات (اختياري)'
                            : 'Experience & Interests (Optional)'}
                        </span>
                      </label>
                      <textarea
                        id="act-interests"
                        rows={4}
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                        placeholder={
                          isAr
                            ? 'أخبرنا عن خبراتك أو اهتماماتك في مجال النشاط...'
                            : 'Share your relevant background or interests in this track...'
                        }
                        className="flex-1 w-full p-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="act-avatar-upload" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'الصورة الشخصية *' : 'Personal Photo *'}</span>
                      </label>
                      <input
                        id="act-avatar-upload"
                        ref={fileInputRef}
                        type="file"
                        accept="image/png,image/jpeg"
                        className="hidden"
                        onChange={(e) => handleFileSelected(e.target.files?.[0])}
                      />
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            fileInputRef.current?.click();
                          }
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragOver(false);
                          handleFileSelected(e.dataTransfer.files?.[0]);
                        }}
                        className={`flex-1 rounded-xl border border-dashed px-4 py-4 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
                          dragOver
                            ? 'border-[#FF8A00] bg-[#FF8A00]/15'
                            : 'border-[#0877C9]/35 bg-[#FFFFFF]/70 dark:bg-[#012041]/60 hover:border-[#FF8A00]'
                        }`}
                      >
                        {avatarDataUrl ? (
                          <div className="flex items-center gap-3">
                            <img
                              src={avatarDataUrl}
                              alt={avatarFileName || 'Preview'}
                              className="w-12 h-12 rounded-full object-cover border border-[#FF8A00]"
                            />
                            <div className="text-start">
                              <div className="text-xs font-semibold text-[#012041] dark:text-[#F4F7FB] truncate max-w-[160px]">
                                {avatarFileName}
                              </div>
                              <button
                                type="button"
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  setAvatarDataUrl(null);
                                  setAvatarFileName('');
                                }}
                                className="text-[11px] text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
                              >
                                {isAr ? 'تغيير الصورة' : 'Change photo'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="w-10 h-10 rounded-full bg-[#0877C9]/12 dark:bg-[#012B54]/75 border border-[#0877C9]/35 flex items-center justify-center text-[#0877C9] dark:text-[#FF8A00] mb-1.5 erth-3d-icon">
                              <User className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-semibold text-[#012041] dark:text-[#F4F7FB]">
                              {isAr ? 'اضغط لرفع الصورة أو اسحبها هنا' : 'Click to upload or drag & drop'}
                            </span>
                            <span className="text-[10px] text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5">
                              {isAr
                                ? 'الصيغ المقبولة: PNG, JPG | الحد الأقصى للحجم: 2MB'
                                : 'Accepted: PNG, JPG | Max size: 2MB'}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Additional Notes (Optional) */}
                  <div>
                    <label htmlFor="act-notes" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                      <span>{isAr ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}</span>
                    </label>
                    <textarea
                      id="act-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        isAr
                          ? 'أي ملاحظات أخرى ترغب في توضيحها...'
                          : 'Any additional notes you would like to share...'
                      }
                      className="w-full p-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                    />
                  </div>

                  {/* Terms & Privacy Checkbox */}
                  <div className="flex items-center justify-start gap-2 text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                    <input
                      id="activity-terms"
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        if (formError) setFormError('');
                      }}
                      className="w-4 h-4 rounded accent-[#FF8A00] cursor-pointer"
                    />
                    <label htmlFor="activity-terms" className="cursor-pointer">
                      {isAr ? 'أوافق على ' : 'I agree to the '}
                      <button
                        type="button"
                        onClick={() => setTermsModalOpen(true)}
                        className="text-[#0877C9] dark:text-[#FF8A00] underline hover:opacity-80 cursor-pointer"
                      >
                        {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
                      </button>
                      {isAr ? ' وسياسة ' : ' and '}
                      <button
                        type="button"
                        onClick={() => setTermsModalOpen(true)}
                        className="text-[#0877C9] dark:text-[#FF8A00] underline hover:opacity-80 cursor-pointer"
                      >
                        {isAr ? 'الخصوصية' : 'Privacy Policy'}
                      </button>
                      {isAr ? ' الخاصة بالنادي' : ' of Erth Club'}
                    </label>
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="t-learn t-press w-full py-3.5 rounded-xl erth-btn-vibrant font-bold text-sm inline-flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{isAr ? 'تأكيد التسجيل' : 'Confirm Registration'}</span>
                    <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Terms & Privacy Modal */}
        <MotionModal
          isOpen={termsModalOpen}
          onClose={() => setTermsModalOpen(false)}
          ariaLabelledBy="act-terms-title"
          maxWidthClass="max-w-lg"
          panelClassName="p-6"
        >
          <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-4">
            <h3 id="act-terms-title" className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
              {isAr ? 'الشروط والأحكام وسياسة الخصوصية' : 'Terms & Privacy Policy'}
            </h3>
            <button
              type="button"
              onClick={() => setTermsModalOpen(false)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="t-press w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
            {isAr
              ? 'تُستخدم بيانات التسجيل في النشاط للتواصل مع المشاركين وتنظيم الحضور وإصدار الشهادات. يلتزم المشارك بحضور الجلسات وفق المواعيد المحددة واحترام آداب الحوار والعمل الجماعي.'
              : 'Registration information is used to coordinate attendance, communicate updates, and issue participation certificates. Participants agree to attend scheduled sessions and uphold respectful conduct.'}
          </p>
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setTermsModalOpen(false)}
              className="t-press px-5 py-2 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer"
            >
              {isAr ? 'موافق' : 'Understood'}
            </button>
          </div>
        </MotionModal>
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: ACTIVITY DETAIL PAGE
  // ============================================================================
  if (viewMode === 'detail' && activeActivity) {
    const gallery =
      activeActivity.gallery && activeActivity.gallery.length >= 3
        ? activeActivity.gallery
        : [activeActivity.image, IMAGES.workshopSeminar, IMAGES.outdoorTeam];
    const mainPhoto = gallery[activeGalleryIdx] || activeActivity.image;
    const sidePhotos = gallery
      .map((src, idx) => ({ src, idx }))
      .filter((item) => item.idx !== activeGalleryIdx)
      .slice(0, 2);

    return (
      <div key={`view-detail-${activeActivity.id}`} className="pb-12 t-view-enter">
        {/* Banner */}
        <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
          <SafeImage
            src={IMAGES.heroSunset}
            alt={isAr ? activeActivity.title.ar : activeActivity.title.en}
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
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#AFC4D8] mb-3">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-[#FF8A00] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{isAr ? 'الرئيسية' : 'Home'}</span>
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="hover:text-[#FF8A00] cursor-pointer transition-colors"
              >
                {isAr ? 'أنشطة النادي' : 'Club Activities'}
              </button>
              {activeActivityCategoryMeta && (
                <>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(activeActivity.category)}
                    className="hover:text-[#FF8A00] cursor-pointer transition-colors"
                  >
                    {isAr
                      ? activeActivityCategoryMeta.name.ar
                      : activeActivityCategoryMeta.name.en}
                  </button>
                </>
              )}
              <span aria-hidden="true">/</span>
              <span className="text-[#FF8A00] font-semibold">
                {isAr ? activeActivity.title.ar : activeActivity.title.en}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F7FB] drop-shadow-sm">
              {getActivityTitleFormatted(activeActivity)}
            </h1>
            <div className="mt-2.5 w-16 h-1 rounded-full bg-[#FF8A00]" />
          </div>
        </section>

        {/* Detail Content — 2:1 Editorial Split (Gallery + Description | Stacked Metadata Cards + CTA) */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Start Column (8 cols): Interactive Gallery + About Activity Card */}
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-4">
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-[#0877C9]/30 bg-[#012041] erth-3d-frame">
                  <SafeImage
                    key={mainPhoto}
                    src={mainPhoto}
                    alt={isAr ? activeActivity.title.ar : activeActivity.title.en}
                    className="w-full h-full object-cover t-view-enter"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {sidePhotos.map((item) => (
                    <button
                      key={item.idx}
                      type="button"
                      aria-label={`${isAr ? 'عرض الصورة' : 'View photo'} ${item.idx + 1}`}
                      onClick={() => setActiveGalleryIdx(item.idx)}
                      className="t-press relative aspect-video rounded-2xl overflow-hidden border border-[#0877C9]/30 hover:border-[#FF8A00] erth-3d-card transition-all cursor-pointer group bg-[#012041]"
                    >
                      <SafeImage
                        src={item.src}
                        alt={`${isAr ? activeActivity.title.ar : activeActivity.title.en} ${item.idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl erth-glass erth-generative-surface p-6 sm:p-7">
                <div className="flex items-center gap-2.5 mb-3">
                  <FileText className="w-5 h-5 text-[#FF8A00] shrink-0" aria-hidden="true" />
                  <h2 className="font-display font-extrabold text-xl text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'وصف النشاط' : 'Activity Description'}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#3E5C7A] dark:text-[#AFC4D8] leading-loose">
                  {isAr ? activeActivity.description.ar : activeActivity.description.en}
                </p>
              </div>
            </div>

            {/* End Column (4 cols): Stacked Individual Metadata Cards + CTA */}
            <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
              {activeActivityCategoryMeta && (
                <div className="rounded-2xl erth-glass erth-3d-card p-4 flex items-center gap-4">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] erth-3d-icon flex items-center justify-center">
                    <Info className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'الفئة' : 'Category'}
                    </p>
                    <p className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? activeActivityCategoryMeta.name.ar : activeActivityCategoryMeta.name.en}
                    </p>
                  </div>
                </div>
              )}

              <div className="rounded-2xl erth-glass erth-3d-card p-4 flex items-center gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] erth-3d-icon flex items-center justify-center">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr ? 'الفئة العمرية' : 'Age Group'}
                  </p>
                  <p className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {activeActivity.ageGroup
                      ? isAr
                        ? activeActivity.ageGroup.ar
                        : activeActivity.ageGroup.en
                      : isAr
                        ? '12 - 18 سنة'
                        : '12 - 18 Years'}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl erth-glass erth-3d-card p-4 flex items-center gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] erth-3d-icon flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr ? 'المكان' : 'Location'}
                  </p>
                  <p className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? activeActivity.location.ar : activeActivity.location.en}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl erth-glass erth-3d-card p-4 flex items-center gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] erth-3d-icon flex items-center justify-center">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr ? 'المواعيد' : 'Schedule'}
                  </p>
                  <p className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {isAr ? activeActivity.schedule.ar : activeActivity.schedule.en}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl erth-glass erth-3d-card p-4 flex items-center gap-4">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] erth-3d-icon flex items-center justify-center">
                  <User className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr ? 'المشرف' : 'Supervisor'}
                  </p>
                  <p className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? activeActivity.supervisor.ar : activeActivity.supervisor.en}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={openActivityRegister}
                className="t-learn t-press w-full mt-2 py-3.5 px-6 rounded-2xl erth-btn-vibrant font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <PenLine className="w-4 h-4" />
                <span>{isAr ? 'سجل في النشاط' : 'Register for Activity'}</span>
                <ArrowIcon className="w-4 h-4 t-learn-arrow" aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 1: CATEGORY DIRECTORY OR CATEGORY SUB-ACTIVITIES
  // ============================================================================
  const BannerIcon =
    selectedCategory !== 'all' ? CATEGORY_ICONS[selectedCategory] : Compass;
  const bannerTitle =
    selectedCategory !== 'all'
      ? isAr
        ? CATEGORY_TITLES[selectedCategory].ar
        : CATEGORY_TITLES[selectedCategory].en
      : isAr
        ? 'أنشطة نادي إرث'
        : 'Erth Club Activities';
  const bannerSubtitle = activeCategoryMeta
    ? isAr
      ? activeCategoryMeta.description.ar
      : activeCategoryMeta.description.en
    : isAr
      ? 'اختر مجال النشاط لاستعراض البرامج المتاحة والتسجيل فيها'
      : 'Choose an activity track to explore available programs and register';

  const showCategoryDirectory = selectedCategory === 'all' && searchQuery.trim() === '';

  return (
    <div className="pb-12">
      {/* Subpage Hero Banner */}
      <section className="relative h-68 sm:h-76 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={bannerTitle}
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

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8">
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
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="hover:text-[#FF8A00] cursor-pointer transition-colors"
            >
              {isAr ? 'الأنشطة' : 'Activities'}
            </button>
            {activeCategoryMeta && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-[#FF8A00] font-semibold">
                  {isAr ? CATEGORY_TITLES[activeCategoryMeta.id].ar : CATEGORY_TITLES[activeCategoryMeta.id].en}
                </span>
              </>
            )}
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] flex items-center justify-center shrink-0 mt-1 erth-3d-icon">
              <BannerIcon className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F7FB] drop-shadow-sm">
                {bannerTitle}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm sm:text-base text-[#AFC4D8] mt-2">
                {bannerSubtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Elevated Glass Container */}
      <div className="-mt-10 relative z-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-3xl erth-glass erth-generative-surface p-6 sm:p-8 space-y-6">
          {/* Header Bar */}
          {selectedCategory === 'all' ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#0877C9]/25">
              <div>
                <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'مجالات الأنشطة في النادي' : 'Club Activity Tracks'}
                </h2>
                <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5">
                  {isAr
                    ? 'اضغط على أي مجال لاستعراض الأنشطة الفرعية والتفاصيل والتسجيل'
                    : 'Click any track to view sub-activities, details, and registration'}
                </p>
              </div>
              <div className="relative w-full sm:w-72 shrink-0">
                <Search
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#3E5C7A] dark:text-[#AFC4D8] absolute top-3.5 ${
                    isAr ? 'left-3.5' : 'right-3.5'
                  }`}
                />
                <input
                  id="act-search"
                  type="search"
                  aria-label={isAr ? 'ابحث عن أي نشاط' : 'Search any activity'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث عن أي نشاط...' : 'Search any activity...'}
                  className={`w-full h-11 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors ${
                    isAr ? 'pr-4 pl-10' : 'pl-4 pr-10'
                  }`}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className="min-h-[36px] px-2 text-xs font-semibold text-[#3E5C7A] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {isAr ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                <span>{isAr ? 'جميع مجالات الأنشطة' : 'All Activity Tracks'}</span>
              </button>
              <span className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                {isAr
                  ? `${filteredActivities.length} أنشطة متاحة`
                  : `${filteredActivities.length} available activities`}
              </span>
            </div>
          )}

          {/* Step 0: 9 Category Cards Directory */}
          {showCategoryDirectory ? (
            <div key="browse-categories" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 t-view-enter">
              {ACTIVITY_CATEGORIES.map((cat, idx) => {
                const IconComp = CATEGORY_ICONS[cat.id];
                const count = activities.filter((a) => a.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    style={{ '--stagger-index': Math.min(idx, 8) } as React.CSSProperties}
                    className="t-stagger-item t-learn t-press group rounded-2xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] p-6 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        className="w-12 h-12 rounded-xl erth-icon-tile erth-3d-icon flex items-center justify-center shrink-0 group-hover:-translate-y-0.5 text-[#FF8A00]"
                        style={{ color: cat.accentColor }}
                      >
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors">
                          {isAr ? CATEGORY_TITLES[cat.id].ar : CATEGORY_TITLES[cat.id].en}
                        </h3>
                        <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1 line-clamp-2 leading-relaxed">
                          {isAr ? cat.description.ar : cat.description.en}
                        </p>
                        <span className="inline-block text-[11px] font-semibold text-[#0877C9] dark:text-[#FF8A00] mt-2 tabular-nums">
                          {isAr ? `${count} أنشطة` : `${count} activities`}
                        </span>
                      </div>
                    </div>
                    <ChevronNav className="w-5 h-5 text-[#3E5C7A] dark:text-[#AFC4D8] group-hover:text-[#FF8A00] shrink-0 transition-colors t-learn-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : filteredActivities.length === 0 ? (
            <div className="py-12 text-center t-view-enter">
              <p className="text-[#3E5C7A] dark:text-[#AFC4D8] text-sm mb-4">
                {isAr
                  ? 'لا توجد أنشطة مطابقة للبحث الحالي.'
                  : 'No activities match your current search.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('all');
                  setSearchQuery('');
                }}
                className="t-press px-5 py-2 rounded-full erth-btn-vibrant text-xs font-bold cursor-pointer"
              >
                {isAr ? 'إعادة ضبط البحث' : 'Reset Search'}
              </button>
            </div>
          ) : (
            /* Step 1: 4-Column Sub-Activity Glass Cards */
            <div key={`browse-${selectedCategory}`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-2 t-view-enter">
              {filteredActivities.map((act, idx) => {
                const IconComp = act.iconName
                  ? ACTIVITY_ICONS[act.iconName]
                  : CATEGORY_ICONS[act.category] || BookOpen;
                const catInfo = ACTIVITY_CATEGORIES.find((c) => c.id === act.category);
                const isEnrolled = enrolledActivityIds.includes(act.id);

                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => openActivityDetail(act)}
                    style={{ '--stagger-index': Math.min(idx, 8) } as React.CSSProperties}
                    className="t-stagger-item t-learn t-press group rounded-2xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] px-5 py-10 flex flex-col items-center justify-center text-center gap-4 cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-2xl erth-icon-tile erth-3d-icon flex items-center justify-center text-[#FF8A00] group-hover:-translate-y-1">
                      <IconComp className="w-9 h-9 stroke-[1.75]" />
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB] group-hover:text-[#D97400] dark:group-hover:text-[#FF8A00] transition-colors">
                        {isAr ? act.title.ar : act.title.en}
                      </h2>
                      {(selectedCategory === 'all' || isEnrolled) && catInfo && (
                        <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                          {selectedCategory === 'all'
                            ? isAr
                              ? catInfo.name.ar
                              : catInfo.name.en
                            : ''}
                          {isEnrolled
                            ? selectedCategory === 'all'
                              ? isAr
                                ? ' · مسجل'
                                : ' · Enrolled'
                              : isAr
                                ? 'مسجل في النشاط'
                                : 'Enrolled'
                            : ''}
                        </p>
                      )}
                    </div>

                    <ChevronNav className="w-5 h-5 text-[#3E5C7A] dark:text-[#AFC4D8] group-hover:text-[#FF8A00] transition-colors t-learn-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
