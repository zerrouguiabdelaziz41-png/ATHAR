import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Home,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { ACTIVITY_CATEGORIES, IMAGES } from '../data/clubData';
import { ClubMemberRecord, Language, PageId } from '../types';
import { ErthLogo } from '../components/ErthLogo';
import { SafeImage } from '../components/SafeImage';

interface MembershipPageProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  onJoinClub: (member: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>) => void;
}

export const MembershipPage: React.FC<MembershipPageProps> = ({
  language,
  onNavigate,
  onJoinClub,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [committee, setCommittee] = useState(ACTIVITY_CATEGORIES[0].name.ar);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);

  const isAr = language === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setError(
        isAr
          ? 'يرجى إدخال الاسم الكامل والبريد الإلكتروني.'
          : 'Please enter your full name and email address.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setError('');
    const matchedCat = ACTIVITY_CATEGORIES.find(
      (c) => c.name.ar === committee || c.name.en === committee
    );
    onJoinClub({
      name: { ar: fullName.trim(), en: fullName.trim() },
      email: email.trim(),
      role: 'member',
      committee: matchedCat
        ? { ar: `اللجنة ال${matchedCat.name.ar}`, en: `${matchedCat.name.en} Committee` }
        : { ar: committee, en: committee },
      gender,
    });
    setJoined(true);
    setFullName('');
    setEmail('');
  };

  return (
    <div className="pb-10">
      {/* Subpage Banner */}
      <section className="relative h-56 sm:h-64 flex items-center overflow-hidden bg-[#06182c]">
        <SafeImage
          src={IMAGES.outdoorTeam}
          alt={isAr ? 'عضوية نادي إرث' : 'Erth Club Membership'}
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
            <span className="text-white font-semibold">{isAr ? 'العضوية' : 'Membership'}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#f97316]/15 border border-[#f97316]/40 text-[#f97316] flex items-center justify-center">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {isAr ? 'العضوية في نادي إرث' : 'Erth Club Membership'}
              </h1>
              <p className="text-sm text-slate-200 mt-0.5">
                {isAr
                  ? 'انضم إلى أكثر من 500 عضو نشط وساهم في صناعة المبادرات'
                  : 'Join over 500 active members shaping youth programs and impact'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Benefits & Digital Card Preview */}
          <div className="lg:col-span-5 space-y-5">
            {/* Digital Membership Card */}
            <div className="rounded-2xl border border-[#f97316]/50 bg-gradient-to-br from-[#0c2747] via-[#071c34] to-[#041120] p-6 text-white shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <ErthLogo size="md" />
                  <div>
                    <div className="font-display font-bold text-lg">
                      {isAr ? 'نادي إرث' : 'Erth Club'}
                    </div>
                    <div className="text-xs text-[#f97316]">
                      {isAr ? 'بطاقة العضوية الرقمية' : 'Digital Membership Card'}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-mono text-sky-200 tabular-nums">ERTH-2025</span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs">
                <div>
                  <div className="text-slate-400">{isAr ? 'حامل البطاقة' : 'Member Name'}</div>
                  <div className="font-bold text-sm mt-0.5">
                    {fullName.trim() || (isAr ? 'عضو جديد' : 'New Member')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">{isAr ? 'اللجنة المختارة' : 'Committee'}</div>
                  <div className="font-bold text-sm mt-0.5 text-amber-300">{committee}</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/50 dark:border-white/15 bg-white/75 dark:bg-[#08223f]/50 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,12,27,0.3)] p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {isAr ? 'مزايا العضوية' : 'Membership Benefits'}
              </h2>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'أولوية التسجيل في جميع الأنشطة والورش والمعسكرات الموسمية.'
                      : 'Priority registration across all seasonal camps, workshops, and activities.'}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'الانضمام المباشر لإحدى لجان النادي التسع والعمل مع مشرفين مختصين.'
                      : 'Direct placement in one of nine specialized committees with experienced mentors.'}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#f97316] shrink-0 mt-0.5" />
                  <span>
                    {isAr
                      ? 'شهادات مشاركة وتطوع معتمدة وساعات عمل موثقة في ملفك الشخصي.'
                      : 'Verified participation and volunteer hour certificates stored in your profile.'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/50 dark:border-white/15 bg-white/75 dark:bg-[#08223f]/50 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,12,27,0.3)] p-6 sm:p-8">
            <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-1">
              {isAr ? 'نموذج طلب الانضمام' : 'Membership Application'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              {isAr
                ? 'أكمل بياناتك ليتم تفعيل عضويتك وإضافتك إلى سجل أعضاء نادي إرث.'
                : 'Complete your details to activate your membership in Erth Club.'}
            </p>

            {joined && (
              <div className="mb-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-3 text-sm text-emerald-700 dark:text-emerald-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>
                    {isAr
                      ? 'مرحباً بك في نادي إرث! تم تسجيل عضويتك بنجاح.'
                      : 'Welcome to Erth Club! Your membership has been registered.'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
                  className="text-xs font-bold underline cursor-pointer"
                >
                  {isAr ? 'الانتقال إلى بوابة العضو' : 'Go to Member Portal'}
                </button>
              </div>
            )}

            {error && (
              <div className="mb-5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-600 dark:text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isAr ? 'مثال: عبدالرحمن السالم' : 'e.g., Abdulrahman Al-Salem'}
                    className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'البريد الإلكتروني' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="member@erth-club.org"
                    className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'المسار / اللجنة المفضلة' : 'Preferred Committee'}
                  </label>
                  <select
                    value={committee}
                    onChange={(e) => setCommittee(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl border border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                  >
                    {ACTIVITY_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={isAr ? cat.name.ar : cat.name.en}>
                        {isAr ? cat.name.ar : cat.name.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'الفئة' : 'Gender'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setGender('male')}
                      className={`h-11 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        gender === 'male'
                          ? 'bg-[#f97316] text-white border-[#f97316]'
                          : 'border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {isAr ? 'ذكر' : 'Male'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('female')}
                      className={`h-11 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        gender === 'female'
                          ? 'bg-[#f97316] text-white border-[#f97316]'
                          : 'border-slate-300 dark:border-sky-800 bg-slate-50 dark:bg-[#06182c] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {isAr ? 'أنثى' : 'Female'}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>{isAr ? 'تأكيد الانضمام لنادي إرث' : 'Join Erth Club'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
