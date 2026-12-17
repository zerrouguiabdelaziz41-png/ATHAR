import React, { useRef, useState } from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Heart,
  HeartHandshake,
  Home,
  Mail,
  MessageSquare,
  Phone,
  Send,
  Star,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { ACTIVITY_CATEGORIES, IMAGES } from '../data/clubData';
import { ClubMemberRecord, Language, PageId } from '../types';
import { ErthLogo } from '../components/ErthLogo';
import { MotionModal } from '../components/MotionModal';
import { SafeImage } from '../components/SafeImage';

interface MembershipPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onJoinClub: (member: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>) => void;
}

const AGE_OPTIONS = Array.from({ length: 28 }, (_, i) => String(18 + i));

export const MembershipPage: React.FC<MembershipPageProps> = ({
  language,
  onNavigate,
  onJoinClub,
}) => {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [committee, setCommittee] = useState('');
  const [bio, setBio] = useState('');
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | null>(null);
  const [avatarFileName, setAvatarFileName] = useState<string>('');
  const [dragOver, setDragOver] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [error, setError] = useState('');
  const [shakeValidation, setShakeValidation] = useState(false);
  const [joined, setJoined] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isAr = language === 'ar';

  const triggerShake = () => {
    setShakeValidation(false);
    window.requestAnimationFrame(() => {
      setShakeValidation(true);
      window.setTimeout(() => setShakeValidation(false), 320);
    });
  };

  const handleFileSelected = (file: File | undefined | null) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      setError(
        isAr
          ? 'يرجى اختيار صورة بصيغة PNG أو JPG فقط.'
          : 'Please upload a PNG or JPG image only.'
      );
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError(
        isAr
          ? 'الحد الأقصى لحجم الصورة الشخصية هو 2MB.'
          : 'Maximum allowed image size is 2MB.'
      );
      return;
    }
    setError('');
    setAvatarFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !age || !phone.trim() || !email.trim()) {
      setError(
        isAr
          ? 'يرجى تعبئة الحقول المطلوبة: الاسم الكامل، العمر، رقم الهاتف، والبريد الإلكتروني.'
          : 'Please fill in all required fields: full name, age, phone, and email.'
      );
      triggerShake();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      triggerShake();
      return;
    }
    if (!acceptedTerms) {
      setError(
        isAr
          ? 'يرجى الموافقة على الشروط والأحكام وسياسة الخصوصية لإرسال الطلب.'
          : 'Please agree to the terms, conditions, and privacy policy to continue.'
      );
      triggerShake();
      return;
    }

    setError('');
    const chosenCategory =
      ACTIVITY_CATEGORIES.find((c) => c.name.ar === committee || c.name.en === committee) ||
      ACTIVITY_CATEGORIES[0];

    onJoinClub({
      name: { ar: fullName.trim(), en: fullName.trim() },
      email: email.trim(),
      role: 'member',
      committee: {
        ar: `اللجنة ال${chosenCategory.name.ar}`,
        en: `${chosenCategory.name.en} Committee`,
      },
      gender: 'male',
      age,
      phone: phone.trim(),
      bio: bio.trim() || undefined,
      avatarDataUrl: avatarDataUrl || undefined,
    });

    setJoined(true);
    setFullName('');
    setAge('');
    setPhone('');
    setEmail('');
    setCommittee('');
    setBio('');
    setAvatarDataUrl(null);
    setAvatarFileName('');
  };

  const conditions = [
    {
      icon: GraduationCap,
      ar: 'الاهتمام بالمجالات الإبداعية والتطويرية',
      en: 'Interest in creative and developmental fields',
    },
    {
      icon: Heart,
      ar: 'الالتزام بقيم النادي وأهدافه',
      en: 'Commitment to club values and goals',
    },
    {
      icon: User,
      ar: 'أن يكون المتقدم من الفئة العمرية المستهدفة (18 - 45 سنة)',
      en: 'Applicant falls within target age group (18 - 45 years)',
    },
    {
      icon: FileText,
      ar: 'تقديم طلب الانضمام عبر الموقع الإلكتروني',
      en: 'Submit membership request via the website',
    },
  ];

  const benefits = [
    {
      icon: Calendar,
      ar: 'المشاركة في الفعاليات والأنشطة',
      en: 'Join events & activities',
    },
    {
      icon: Award,
      ar: 'الحصول على دورات وورش عمل',
      en: 'Access courses & workshops',
    },
    {
      icon: Users,
      ar: 'التواصل مع خبراء ومختصين',
      en: 'Connect with mentors',
    },
    {
      icon: HeartHandshake,
      ar: 'فرص التطوع والمبادرات',
      en: 'Volunteer & initiatives',
    },
    {
      icon: BadgeCheck,
      ar: 'شهادات معتمدة عند المشاركة',
      en: 'Verified certificates',
    },
  ];

  return (
    <div className="pb-12">
      {/* Subpage Hero Banner */}
      <section className="relative h-64 sm:h-72 pt-16 flex items-center overflow-hidden bg-[#012041] border-b border-[#0877C9]/35">
        <SafeImage
          src={IMAGES.heroSunset}
          alt={isAr ? 'العضوية والانضمام — نادي إرث' : 'Erth Club Membership'}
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
            <span className="text-[#FF8A00] font-semibold">
              {isAr ? 'العضوية والانضمام' : 'Membership & Joining'}
            </span>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#012B54]/75 backdrop-blur-xl border border-[#0877C9]/45 text-[#FF8A00] flex items-center justify-center shrink-0 erth-3d-icon mt-1">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#F4F7FB] drop-shadow-sm">
                {isAr ? 'العضوية والانضمام' : 'Membership & Joining'}
              </h1>
              <div className="mt-2 w-14 h-1 rounded-full bg-[#FF8A00]" />
              <p className="text-sm text-[#AFC4D8] mt-1.5">
                {isAr
                  ? 'كن جزءاً من مجتمعنا الإبداعي .. وانضم إلى نادي إرث'
                  : 'Become part of our creative community .. and join Erth Club'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Membership Layout */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right Column (RTL Start): Registration Form */}
          <div className="lg:col-span-6 rounded-3xl erth-glass erth-generative-surface p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-3 pb-4 border-b border-[#0877C9]/25 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center shrink-0 mt-0.5 erth-3d-icon">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-xl text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'استمارة التسجيل' : 'Registration Form'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-1">
                    {isAr
                      ? 'يرجى تعبئة البيانات التالية بدقة، وسيتم إرسال طلبك إلى إدارة النادي لمراجعته والموافقة عليه.'
                      : 'Please fill out your details accurately; your request will be reviewed by club management.'}
                  </p>
                </div>
              </div>

              {joined && (
                <div
                  role="status"
                  aria-live="polite"
                  className="t-toast-enter mb-5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-emerald-800 dark:text-emerald-200"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>
                      {isAr
                        ? 'تم إرسال طلب انضمامك إلى نادي إرث بنجاح! سيتواصل معك فريق النادي قريباً.'
                        : 'Your Erth Club membership application has been submitted successfully!'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('account')}
                    className="t-press text-xs font-bold underline cursor-pointer whitespace-nowrap"
                  >
                    {isAr ? 'الانتقال إلى بوابة العضو' : 'Go to Member Portal'}
                  </button>
                </div>
              )}

              {error && (
                <div
                  id="mem-form-error"
                  role="alert"
                  aria-live="polite"
                  className="t-toast-enter mb-5 rounded-xl border border-red-500/40 bg-red-500/15 backdrop-blur-md p-3.5 text-sm text-red-700 dark:text-red-200"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* Right sub-column (RTL): Full Name, Phone, Interests */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="mem-fullname" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <User className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'الاسم الكامل *' : 'Full Name *'}</span>
                      </label>
                      <input
                        id="mem-fullname"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(error) && !fullName.trim()}
                        aria-describedby={error ? 'mem-form-error' : undefined}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (error) setError('');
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
                      <label htmlFor="mem-phone" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'رقم الهاتف *' : 'Phone Number *'}</span>
                      </label>
                      <input
                        id="mem-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(error) && !phone.trim()}
                        aria-describedby={error ? 'mem-form-error' : undefined}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder={isAr ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !phone.trim()
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="mem-committee" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Star className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'التخصصات / الاهتمامات' : 'Specialties / Interests'}</span>
                      </label>
                      <select
                        id="mem-committee"
                        value={committee}
                        onChange={(e) => setCommittee(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                      >
                        <option value="">{isAr ? 'اختر اهتماماتك' : 'Select your interests'}</option>
                        {ACTIVITY_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={isAr ? cat.name.ar : cat.name.en}>
                            {isAr ? cat.name.ar : cat.name.en}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Left sub-column (RTL): Age, Email, Personal Photo Upload */}
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="mem-age" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'العمر *' : 'Age *'}</span>
                      </label>
                      <select
                        id="mem-age"
                        required
                        aria-invalid={Boolean(error) && !age}
                        aria-describedby={error ? 'mem-form-error' : undefined}
                        value={age}
                        onChange={(e) => {
                          setAge(e.target.value);
                          if (error) setError('');
                        }}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && !age
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      >
                        <option value="">{isAr ? 'اختر عمرك' : 'Select your age'}</option>
                        {AGE_OPTIONS.map((yr) => (
                          <option key={yr} value={yr}>
                            {isAr ? `${yr} سنة` : `${yr} years`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mem-email" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'البريد الإلكتروني *' : 'Email Address *'}</span>
                      </label>
                      <input
                        id="mem-email"
                        type="email"
                        autoComplete="email"
                        required
                        aria-invalid={Boolean(error) && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
                        aria-describedby={error ? 'mem-form-error' : undefined}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder={isAr ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                        className={`t-input w-full h-11 px-4 rounded-xl border bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] ${
                          shakeValidation && (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
                            ? 'is-shaking border-red-500/70'
                            : 'border-[#0877C9]/30 dark:border-[#0877C9]/45'
                        }`}
                      />
                    </div>

                    <div>
                      <label htmlFor="mem-avatar-upload" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        <span>{isAr ? 'الصورة الشخصية *' : 'Personal Photo *'}</span>
                      </label>
                      <input
                        id="mem-avatar-upload"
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
                        className={`rounded-xl border border-dashed px-3 py-3 text-center transition-all duration-[var(--duration-quick)] cursor-pointer ${
                          dragOver
                            ? 'border-[#FF8A00] bg-[#FF8A00]/15 scale-[1.01]'
                            : 'border-[#0877C9]/35 bg-[#FFFFFF]/70 dark:bg-[#012041]/60 hover:border-[#FF8A00]'
                        }`}
                      >
                        {avatarDataUrl ? (
                          <div className="flex items-center justify-center gap-3">
                            <img
                              src={avatarDataUrl}
                              alt={avatarFileName || 'Preview'}
                              className="w-11 h-11 rounded-full object-cover border border-[#FF8A00]"
                            />
                            <div className="text-start min-w-0">
                              <div className="text-xs font-semibold text-[#012041] dark:text-[#F4F7FB] truncate max-w-[140px]">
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
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-9 h-9 rounded-full bg-[#0877C9]/12 dark:bg-[#012B54]/75 border border-[#0877C9]/35 flex items-center justify-center text-[#0877C9] dark:text-[#FF8A00] erth-3d-icon">
                              <User className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-semibold text-[#012041] dark:text-[#F4F7FB]">
                              {isAr ? 'اضغط لرفع الصورة أو اسحبها هنا' : 'Click to upload or drag & drop'}
                            </span>
                            <span className="text-[10px] text-[#3E5C7A] dark:text-[#AFC4D8]">
                              {isAr
                                ? 'الصيغ المقبولة: PNG, JPG | الحد الأقصى للحجم: 2MB'
                                : 'Accepted: PNG, JPG | Max size: 2MB'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Short Bio (Optional) */}
                <div>
                  <label htmlFor="mem-bio" className="flex items-center gap-1.5 text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                    <span>{isAr ? 'نبذة مختصرة عنك (اختياري)' : 'Short Bio (Optional)'}</span>
                  </label>
                  <textarea
                    id="mem-bio"
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder={
                      isAr
                        ? 'اكتب نبذة قصيرة عن نفسك، مهاراتك أو أي معلومات إضافية ترغب بمشاركتها.'
                        : 'Write a brief note about yourself, your skills, or interests.'
                    }
                    className="w-full p-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                  />
                </div>

                {/* Terms Agreement */}
                <div className="flex items-center justify-start gap-2 text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                  <input
                    id="membership-terms"
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      if (error) setError('');
                    }}
                    className="w-4 h-4 rounded accent-[#FF8A00] cursor-pointer"
                  />
                  <label htmlFor="membership-terms" className="cursor-pointer">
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

                <button
                  type="submit"
                  className="t-press w-full py-3.5 rounded-xl erth-btn-vibrant font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isAr ? 'إرسال الطلب' : 'Submit Application'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Left Column (RTL End): Conditions + Benefits + Promotional Banner */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Membership Conditions Card */}
            <div className="rounded-3xl erth-glass erth-generative-surface p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center shrink-0 erth-3d-icon">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-xl text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'شروط الانضمام' : 'Membership Conditions'}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5">
                    {isAr
                      ? 'للانضمام إلى نادي إرث، يرجى استيفاء الشروط التالية:'
                      : 'To join Erth Club, please meet the following requirements:'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {conditions.map((cond, idx) => {
                  const Icon = cond.icon;
                  return (
                    <div
                      key={idx}
                      style={{ '--stagger-index': idx } as React.CSSProperties}
                      className="t-stagger-item rounded-2xl erth-glass-subtle erth-3d-card px-3 py-4 flex flex-col items-center justify-center text-center gap-2.5"
                    >
                      <Icon className="w-6 h-6 text-[#FF8A00]" />
                      <p className="text-xs font-semibold text-[#012041] dark:text-[#F4F7FB] leading-relaxed">
                        {isAr ? cond.ar : cond.en}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Membership Benefits + Bottom Promotional Banner Card */}
            <div className="rounded-3xl erth-glass erth-generative-surface p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center shrink-0 erth-3d-icon">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-xl text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'مميزات العضوية' : 'Membership Benefits'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5">
                      {isAr
                        ? 'بعد انضمامك إلى النادي ستحصل على العديد من المميزات:'
                        : 'Once you join Erth Club, you gain access to key benefits:'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {benefits.map((benefit, idx) => {
                    const Icon = benefit.icon;
                    return (
                      <div
                        key={idx}
                        style={{ '--stagger-index': idx + 4 } as React.CSSProperties}
                        className="t-stagger-item group rounded-2xl erth-glass-subtle erth-3d-card px-2.5 py-4 flex flex-col items-center justify-center text-center gap-2.5"
                      >
                        <div className="w-10 h-10 rounded-full erth-icon-tile text-[#FF8A00] flex items-center justify-center erth-3d-icon group-hover:-translate-y-0.5">
                          <Icon className="w-5 h-5" />
                        </div>
                        <p className="text-[11px] sm:text-xs font-semibold text-[#012041] dark:text-[#F4F7FB] leading-snug">
                          {isAr ? benefit.ar : benefit.en}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Promotional Banner */}
              <div className="relative rounded-2xl overflow-hidden border border-[#0877C9]/35 h-36 sm:h-40 flex items-center px-6 bg-[#012041] erth-3d-frame erth-generative-surface">
                <SafeImage
                  src={IMAGES.outdoorTeam}
                  alt={isAr ? 'معاً .. نصنع فرقاً' : 'Together .. Making a Difference'}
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
                  className="pointer-events-none absolute -top-10 end-4 w-44 h-44 rounded-full opacity-40 blur-2xl"
                  style={{ background: 'radial-gradient(circle, rgba(255,138,0,0.22), transparent 70%)' }}
                />
                <div className="relative z-10 flex items-center gap-4">
                  <ErthLogo size="md" className="shrink-0" />
                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#F4F7FB] drop-shadow-sm">
                      {isAr ? 'معاً .. ' : 'Together .. '}
                      <span className="text-[#FF8A00]">
                        {isAr ? 'نصنع فرقاً' : 'We Make a Difference'}
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#AFC4D8] mt-1">
                      {isAr
                        ? 'انضم إلينا وكن جزءاً من رحلة الإبداع والتغيير'
                        : 'Join us and be part of a journey of creativity and positive change'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms & Privacy Modal */}
      <MotionModal
        isOpen={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
        ariaLabelledBy="mem-terms-title"
        maxWidthClass="max-w-lg"
        panelClassName="p-6"
      >
        <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-4">
          <h3 id="mem-terms-title" className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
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
            ? 'يلتزم نادي إرث بحماية بيانات الأعضاء واستخدامها حصراً لأغراض التسجيل، التنسيق الإداري، وإصدار شهادات المشاركة المعتمدة. يشترط الالتزام بمدونة السلوك الشبابي واحترام قيم العمل التطوعي والتعاون داخل جميع أنشطة النادي.'
            : 'Erth Club safeguards member data strictly for registration, administrative coordination, and certified participation records. Members agree to uphold the youth code of conduct and collaborative values across all activities.'}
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
};
