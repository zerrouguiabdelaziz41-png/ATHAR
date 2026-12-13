import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Plus,
  Settings,
  Shield,
  User,
  UserCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { ACTIVITY_CATEGORIES, IMAGES } from '../data/clubData';
import {
  AccountRole,
  ActivityCategoryId,
  ClubActivity,
  ClubMemberRecord,
  EnrollmentRequest,
  Language,
  NewsArticle,
  PageId,
  RequestStatus,
} from '../types';
import { AvatarIllustration, ErthLogo } from '../components/ErthLogo';
import { SafeImage } from '../components/SafeImage';

interface AccountPageProps {
  language: Language;
  activeRole: AccountRole;
  onSelectRole: (role: AccountRole) => void;
  activities: ClubActivity[];
  enrolledActivityIds: string[];
  news: NewsArticle[];
  requests: EnrollmentRequest[];
  members: ClubMemberRecord[];
  userEmail?: string;
  onUpdateRequestStatus: (id: string, status: RequestStatus) => void;
  onAddActivity: (activity: Omit<ClubActivity, 'id' | 'participantsCount'>) => void;
  onPublishNews: (article: Omit<NewsArticle, 'id'>) => void;
  onAddMember: (member: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>) => void;
  onSignOut?: () => void;
  onNavigate: (page: PageId) => void;
}

interface CircularRingProps {
  value: number;
  max?: number;
  label: string;
  displayText: string;
}

const CircularRing: React.FC<CircularRingProps> = ({
  value,
  max = 100,
  label,
  displayText,
}) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const r = 34;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (pct / 100) * circ;

  return (
    <div className="flex flex-col items-center text-center gap-2">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            className="text-sky-950/12 dark:text-white/15"
          />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="#F28C28"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            style={{ filter: 'drop-shadow(0 0 6px rgba(242, 140, 40, 0.45))' }}
          />
        </svg>
        <span className="absolute font-display font-extrabold text-lg text-[#073568] dark:text-white tabular-nums">
          {displayText}
        </span>
      </div>
      <span className="text-xs font-medium text-slate-600 dark:text-sky-100/75 leading-snug max-w-[110px]">
        {label}
      </span>
    </div>
  );
};

export const AccountPage: React.FC<AccountPageProps> = ({
  language,
  activeRole,
  onSelectRole,
  activities,
  enrolledActivityIds,
  news,
  requests,
  members,
  userEmail = '',
  onUpdateRequestStatus,
  onAddActivity,
  onPublishNews,
  onAddMember,
  onSignOut,
  onNavigate,
}) => {
  const [sidebarTab, setSidebarTab] = useState<string>('overview');
  const [modalMode, setModalMode] = useState<'news' | 'activity' | 'member' | null>(null);

  // Quick modal states
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<ActivityCategoryId>('cultural');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<AccountRole>('member');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const isAr = language === 'ar';

  const switchRole = (role: AccountRole) => {
    onSelectRole(role);
    setSidebarTab('overview');
  };

  const showFeedback = (msg: string) => {
    setFeedbackBanner(msg);
    window.setTimeout(() => setFeedbackBanner(null), 3500);
  };

  const renderStatusBadge = (status: RequestStatus) => {
    if (status === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isAr ? 'مقبول' : 'Approved'}</span>
        </span>
      );
    }
    if (status === 'pending') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/35">
          <Clock className="w-3.5 h-3.5" />
          <span>{isAr ? 'قيد المراجعة' : 'Pending'}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-500/15 text-slate-600 dark:text-slate-300 border border-slate-500/30">
        <XCircle className="w-3.5 h-3.5" />
        <span>{isAr ? 'مرفوض' : 'Declined'}</span>
      </span>
    );
  };

  // Sidebar Items per Role
  const sidebarItems =
    activeRole === 'member'
      ? [
          { id: 'overview', ar: 'الصفحة الرئيسية', en: 'Dashboard Home', icon: Home },
          { id: 'profile', ar: 'ملفي الشخصي', en: 'My Profile', icon: User },
          { id: 'activities', ar: 'الأنشطة', en: 'My Activities', icon: Calendar },
          { id: 'requests', ar: 'طلباتي', en: 'My Requests', icon: ClipboardList },
          { id: 'news', ar: 'الإعلانات والأخبار', en: 'Announcements', icon: Megaphone },
          { id: 'settings', ar: 'إعدادات الحساب', en: 'Account Settings', icon: Settings },
        ]
      : activeRole === 'supervisor'
        ? [
            { id: 'overview', ar: 'الصفحة الرئيسية', en: 'Supervisor Home', icon: Home },
            { id: 'activities', ar: 'إدارة الأنشطة', en: 'Manage Activities', icon: Calendar },
            { id: 'participants', ar: 'المشاركون', en: 'Participants', icon: Users },
            { id: 'requests', ar: 'الطلبات', en: 'Requests', icon: ClipboardList },
            { id: 'news', ar: 'الإعلانات', en: 'Announcements', icon: Megaphone },
            { id: 'settings', ar: 'إعدادات الحساب', en: 'Account Settings', icon: Settings },
          ]
        : [
            { id: 'overview', ar: 'لوحة التحكم', en: 'Admin Console', icon: LayoutDashboard },
            { id: 'members', ar: 'إدارة الأعضاء', en: 'Manage Members', icon: Users },
            { id: 'activities', ar: 'إدارة الأنشطة', en: 'Manage Activities', icon: Calendar },
            { id: 'requests', ar: 'طلبات التسجيل', en: 'Registration Requests', icon: ClipboardList },
            { id: 'news', ar: 'الأخبار والإعلانات', en: 'News & Announcements', icon: Megaphone },
            { id: 'permissions', ar: 'الصلاحيات', en: 'Permissions', icon: Shield },
            { id: 'settings', ar: 'إعدادات الموقع', en: 'Site Settings', icon: Settings },
          ];

  const matchedMember =
    (userEmail
      ? members.find((m) => m.email.toLowerCase() === userEmail.toLowerCase())
      : undefined) || members[0];

  const profileInfo =
    activeRole === 'member'
      ? {
          greeting: matchedMember
            ? isAr
              ? `مرحباً ${matchedMember.name.ar}`
              : `Welcome, ${matchedMember.name.en}`
            : isAr
              ? 'مرحباً بك في حساب العضو'
              : 'Member Portal',
          roleSubtitle: userEmail
            ? userEmail
            : isAr
              ? 'عضو في نادي إرث'
              : 'Member at Erth Club',
          gender: matchedMember?.gender || ('male' as const),
          variant: 0,
        }
      : activeRole === 'supervisor'
        ? {
            greeting: isAr ? 'لوحة مشرف النشاط' : 'Supervisor Portal',
            roleSubtitle: userEmail
              ? userEmail
              : isAr
                ? 'لجنة الإشراف — نادي إرث'
                : 'Supervision Committee — Erth Club',
            gender: 'male' as const,
            variant: 1,
          }
        : {
            greeting: isAr ? 'لوحة مدير الموقع' : 'Site Admin Console',
            roleSubtitle: userEmail
              ? userEmail
              : isAr
                ? 'إدارة نادي إرث'
                : 'Erth Club Administration',
            gender: 'female' as const,
            variant: 2,
          };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, '/');

    if (modalMode === 'news') {
      const formattedDate = new Date().toLocaleDateString(isAr ? 'ar-DZ' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      onPublishNews({
        category: 'general',
        categoryLabel: { ar: 'أخبار عامة', en: 'General News' },
        title: { ar: newTitle.trim(), en: newTitle.trim() },
        summary: {
          ar: newDesc.trim() || newTitle.trim(),
          en: newDesc.trim() || newTitle.trim(),
        },
        body: [
          {
            ar: newDesc.trim() || newTitle.trim(),
            en: newDesc.trim() || newTitle.trim(),
          },
        ],
        quote: {
          ar: '« نصنع الحاضر... ونترك إرث المستقبل »',
          en: '"Shaping the Present... Leaving Future Legacy"',
        },
        date: { ar: formattedDate, en: formattedDate },
        author: { ar: 'إدارة النادي', en: 'Club Administration' },
        image: IMAGES.workshopSeminar,
        gallery: [IMAGES.workshopSeminar, IMAGES.clubBuilding, IMAGES.techAward, IMAGES.outdoorTeam],
      });
      showFeedback(isAr ? 'تم نشر الخبر بنجاح!' : 'News published successfully!');
    } else if (modalMode === 'activity') {
      const endDateStr = new Date(Date.now() + 30 * 86400000)
        .toISOString()
        .slice(0, 10)
        .replace(/-/g, '/');
      onAddActivity({
        category: newCategory,
        title: { ar: newTitle.trim(), en: newTitle.trim() },
        description: {
          ar: newDesc.trim() || 'برنامج شبابي تفاعلي ضمن خطة نادي إرث.',
          en: newDesc.trim() || 'Interactive youth program within Erth Club.',
        },
        schedule: { ar: 'وفق جدول النادي الأسبوعي', en: 'Per club weekly schedule' },
        dateRange: `${todayStr} - ${endDateStr}`,
        supervisor: { ar: 'لجنة الإشراف — نادي إرث', en: 'Club Supervision Committee' },
        capacity: 40,
        image: IMAGES.outdoorTeam,
        location: { ar: 'دار الشباب مراكب قدور - سوق أهراس', en: 'Dar El Chebab Marakeb Kaddour - Souk Ahras' },
        status: 'active',
      });
      showFeedback(isAr ? 'تمت إضافة النشاط بنجاح!' : 'Activity created successfully!');
    } else if (modalMode === 'member') {
      if (!newMemberEmail.trim()) return;
      onAddMember({
        name: { ar: newTitle.trim(), en: newTitle.trim() },
        email: newMemberEmail.trim(),
        role: newMemberRole,
        committee: { ar: 'اللجنة الثقافية', en: 'Cultural Committee' },
        gender: 'male',
      });
      showFeedback(isAr ? 'تمت إضافة العضو بنجاح!' : 'Member added successfully!');
    }

    setNewTitle('');
    setNewDesc('');
    setNewMemberEmail('');
    setModalMode(null);
  };

  const pendingCount = requests.filter((r) => r.status === 'pending').length;
  const enrolledActivities = activities.filter((a) => enrolledActivityIds.includes(a.id));
  const activeActivitiesCount = activities.filter((a) => a.status === 'active').length;
  const totalParticipants = activities.reduce((sum, a) => sum + a.participantsCount, 0);
  const totalCapacity = activities.reduce((sum, a) => sum + a.capacity, 0);
  const participationRate =
    totalCapacity > 0 ? Math.round((totalParticipants / totalCapacity) * 100) : 0;

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 space-y-6">
      {/* Role Switcher Banner */}
      <div className="rounded-2xl erth-glass erth-generative-surface p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ErthLogo size="sm" />
          <div>
            <h1 className="font-display font-bold text-base sm:text-lg text-[#073568] dark:text-white">
              {isAr ? 'بوابة الحسابات والصلاحيات — نادي إرث' : 'Erth Club Account Portals'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-sky-100/70">
              {isAr
                ? 'استعرض واجهة العضو، مشرف النشاط، ومدير الموقع بشكل تفاعلي'
                : 'Switch seamlessly between Member, Activity Supervisor, and Site Manager portals'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-white/75 dark:bg-[#031934]/60 border border-[#073568]/15 dark:border-sky-300/25 p-1.5 rounded-xl">
          <button
            type="button"
            onClick={() => switchRole('member')}
            className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              activeRole === 'member'
                ? 'erth-btn-vibrant'
                : 'text-[#073568] dark:text-sky-100/80 hover:text-[#F28C28] dark:hover:text-[#FFA64D]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{isAr ? 'حساب عضو' : 'Member'}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRole('supervisor')}
            className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              activeRole === 'supervisor'
                ? 'erth-btn-vibrant'
                : 'text-[#073568] dark:text-sky-100/80 hover:text-[#F28C28] dark:hover:text-[#FFA64D]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{isAr ? 'حساب مشرف نشاط' : 'Supervisor'}</span>
          </button>

          <button
            type="button"
            onClick={() => switchRole('admin')}
            className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              activeRole === 'admin'
                ? 'erth-btn-vibrant'
                : 'text-[#073568] dark:text-sky-100/80 hover:text-[#F28C28] dark:hover:text-[#FFA64D]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{isAr ? 'حساب مدير الموقع' : 'Site Admin'}</span>
          </button>
        </div>
      </div>

      {feedbackBanner && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md px-4 py-3 flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-200">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{feedbackBanner}</span>
        </div>
      )}

      {/* Main Dashboard Grid: Sidebar + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Role Sidebar */}
        <aside className="lg:col-span-3 rounded-2xl erth-glass erth-generative-surface p-3 flex flex-col justify-between">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = sidebarTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSidebarTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F28C28]/15 text-[#F28C28] dark:text-[#FFA64D] border border-[#F28C28]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_16px_-6px_rgba(242,140,40,0.3)]'
                      : 'text-[#073568] dark:text-sky-50/85 hover:bg-[#073568]/6 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? item.ar : item.en}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-3 border-t border-[#073568]/12 dark:border-sky-300/18">
            <button
              type="button"
              onClick={() => (onSignOut ? onSignOut() : onNavigate('home'))}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-sky-100/80 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace Panel */}
        <div className="lg:col-span-9 space-y-5">
          {/* Profile Greeting Header Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#073568]/15 dark:border-sky-300/25 h-32 sm:h-36 flex items-center px-6 bg-[#031934] erth-3d-frame">
            <SafeImage
              src={
                activeRole === 'member'
                  ? IMAGES.heroSunset
                  : activeRole === 'supervisor'
                    ? IMAGES.techAward
                    : IMAGES.workshopSeminar
              }
              alt={profileInfo.greeting}
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div
              className={`absolute inset-0 ${
                isAr
                  ? 'bg-gradient-to-l from-[#031934]/95 via-[#073568]/78 to-transparent'
                  : 'bg-gradient-to-r from-[#031934]/95 via-[#073568]/78 to-transparent'
              }`}
            />
            <div
              className="pointer-events-none absolute -top-12 end-8 w-48 h-48 rounded-full opacity-40 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(242,140,40,0.45), transparent 70%)' }}
            />

            <div className="relative z-10 flex items-center gap-4">
              <AvatarIllustration
                name={profileInfo.greeting}
                gender={profileInfo.gender}
                variant={profileInfo.variant}
                size="lg"
              />
              <div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white drop-shadow-sm">
                  {profileInfo.greeting}
                </h2>
                <p className="text-xs sm:text-sm text-[#FFA64D] mt-0.5">
                  {profileInfo.roleSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* VIEW 1: OVERVIEW (Member) */}
          {sidebarTab === 'overview' && activeRole === 'member' && (
            <>
              {/* Member KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Bell className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'الإعلانات المنشورة' : 'Announcements'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {news.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#073568]/10 dark:bg-sky-500/15 border border-[#073568]/20 dark:border-sky-300/25 text-[#073568] dark:text-[#38bdf8] flex items-center justify-center erth-3d-icon">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'طلبات التسجيل' : 'Enrollment Requests'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {requests.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'الأنشطة المسجلة' : 'Enrolled Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {enrolledActivities.length}
                  </span>
                </div>
              </div>

              {/* Member 3 Cards Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Announcements */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#08203a] dark:text-white">
                      {isAr ? 'آخر الإعلانات والأخبار' : 'Latest Announcements'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="text-xs font-semibold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-sky-900/20 dark:border-sky-300/25 flex items-center justify-center text-center text-xs text-slate-500 dark:text-sky-100/70 px-3">
                      {isAr ? 'لا توجد إعلانات منشورة حالياً.' : 'No announcements published yet.'}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {news.slice(0, 3).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onNavigate('news')}
                          className="w-full flex items-center gap-3 text-start hover:bg-sky-950/5 dark:hover:bg-white/10 p-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <SafeImage
                            src={item.image}
                            alt={isAr ? item.title.ar : item.title.en}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#08203a] dark:text-white line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-sky-100/60 mt-0.5 tabular-nums">
                              {isAr ? item.date.ar : item.date.en}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Request Status */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#08203a] dark:text-white">
                      {isAr ? 'حالة طلبات التسجيل' : 'Enrollment Status'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {requests.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-sky-900/20 dark:border-sky-300/25 flex items-center justify-center text-center text-xs text-slate-500 dark:text-sky-100/70 px-3">
                      {isAr ? 'لا توجد طلبات تسجيل مسجلة حالياً.' : 'No enrollment requests submitted yet.'}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {requests.slice(0, 3).map((req) => (
                        <div
                          key={req.id}
                          className="rounded-xl erth-glass-subtle px-3.5 py-2.5 flex items-center justify-between gap-2"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#08203a] dark:text-white">
                              {isAr ? req.activityTitle.ar : req.activityTitle.en}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-sky-100/60 tabular-nums">
                              {req.date}
                            </div>
                          </div>
                          {renderStatusBadge(req.status)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Enrolled Activities */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#08203a] dark:text-white">
                      {isAr ? 'الأنشطة التي سجلت فيها' : 'Registered Activities'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigate('activities')}
                      className="text-xs font-semibold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {enrolledActivities.length === 0 ? (
                    <div className="flex-1 py-6 rounded-xl border border-dashed border-[#073568]/20 dark:border-sky-300/25 flex flex-col items-center justify-center text-center gap-2.5 px-3">
                      <p className="text-xs text-slate-500 dark:text-sky-100/70">
                        {isAr ? 'لم تسجل في أي نشاط بعد.' : 'You have not enrolled in any activities yet.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('activities')}
                        className="px-3.5 py-1.5 rounded-full erth-btn-vibrant text-[11px] font-bold cursor-pointer"
                      >
                        {isAr ? 'استعراض الأنشطة' : 'Browse Activities'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {enrolledActivities.slice(0, 4).map((act) => (
                        <button
                          key={act.id}
                          type="button"
                          onClick={() => onNavigate('activities')}
                          className="rounded-xl overflow-hidden erth-glass-subtle erth-3d-card text-start hover:border-[#F28C28] dark:hover:border-[#FFA64D] cursor-pointer"
                        >
                          <SafeImage
                            src={act.image}
                            alt={isAr ? act.title.ar : act.title.en}
                            className="w-full h-16 object-cover"
                          />
                          <div className="p-2">
                            <div className="text-[11px] font-bold text-[#073568] dark:text-white line-clamp-1">
                              {isAr ? act.title.ar : act.title.en}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-sky-100/60 tabular-nums mt-0.5">
                              {act.dateRange.split(' - ')[0]}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* VIEW 2: SUPERVISOR OVERVIEW */}
          {sidebarTab === 'overview' && activeRole === 'supervisor' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'الأنشطة النشطة' : 'Active Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {activeActivitiesCount}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#073568]/10 dark:bg-sky-500/15 border border-[#073568]/20 dark:border-sky-300/25 text-[#073568] dark:text-[#38bdf8] flex items-center justify-center erth-3d-icon">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'المشاركون' : 'Participants'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {totalParticipants}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'إدارة الأنشطة الجديدة' : 'New Activity Drafts'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="px-3 py-1.5 rounded-lg erth-btn-vibrant text-xs font-bold cursor-pointer"
                  >
                    {isAr ? 'إضافة +' : 'Add +'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Quick Stats Rings */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white">
                      {isAr ? 'إحصائيات سريعة' : 'Quick Stats'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('participants')}
                      className="text-xs font-semibold text-[#073568] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <CircularRing
                      value={activeActivitiesCount}
                      max={Math.max(activities.length, 1)}
                      displayText={String(activeActivitiesCount)}
                      label={isAr ? 'أنشطة نشطة' : 'Active'}
                    />
                    <CircularRing
                      value={pendingCount}
                      max={Math.max(requests.length, 1)}
                      displayText={String(pendingCount)}
                      label={isAr ? 'طلبات قيد المراجعة' : 'Pending'}
                    />
                    <CircularRing
                      value={totalParticipants}
                      max={Math.max(totalCapacity, 1)}
                      displayText={String(totalParticipants)}
                      label={isAr ? 'المشاركون' : 'Attendees'}
                    />
                  </div>
                </div>

                {/* Recent Submissions */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white">
                      {isAr ? 'آخر الإعلانات والتقارير' : 'Recent Activity Reports'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#073568] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#073568]/20 dark:border-sky-300/25 flex items-center justify-center text-center text-xs text-slate-500 dark:text-sky-100/70 px-3">
                      {isAr ? 'لا توجد تقارير أو أخبار منشورة حالياً.' : 'No reports or news published yet.'}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {news.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-2 rounded-xl erth-glass-subtle"
                        >
                          <SafeImage
                            src={item.image}
                            alt={isAr ? item.title.ar : item.title.en}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#073568] dark:text-white line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-sky-100/60 tabular-nums mt-0.5">
                              {isAr ? item.date.ar : item.date.en}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Assigned Current Activities */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white">
                      {isAr ? 'الأنشطة الحالية' : 'Current Activities'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('activities')}
                      className="text-xs font-semibold text-[#073568] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {activities.slice(0, 3).map((act) => (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl erth-glass-subtle"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#073568] dark:text-white line-clamp-1">
                            {isAr ? act.title.ar : act.title.en}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-sky-100/60 tabular-nums mt-0.5">
                            {act.dateRange}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSidebarTab('activities')}
                          className="px-3 py-1.5 rounded-lg border border-[#073568] dark:border-[#38bdf8] text-[#073568] dark:text-[#38bdf8] hover:bg-[#073568] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
                        >
                          {isAr ? 'إدارة' : 'Manage'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* VIEW 3: ADMIN OVERVIEW */}
          {sidebarTab === 'overview' && activeRole === 'admin' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'إجمالي الأعضاء' : 'Total Members'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {members.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#073568]/10 dark:bg-sky-500/15 border border-[#073568]/20 dark:border-sky-300/25 text-[#073568] dark:text-[#38bdf8] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'الأنشطة الكلية' : 'Total Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {activities.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/35 dark:border-sky-300/25 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-sky-100/80">
                      {isAr ? 'الأخبار والإعلانات' : 'News & Posts'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#073568] dark:text-white tabular-nums">
                    {news.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Site Analytics */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5">
                  <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white mb-5">
                    {isAr ? 'إحصائيات الموقع' : 'Site Analytics'}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <CircularRing
                      value={participationRate}
                      max={100}
                      displayText={`${participationRate}%`}
                      label={isAr ? 'نسبة الإشغال' : 'Participation Rate'}
                    />
                    <CircularRing
                      value={activeActivitiesCount}
                      max={Math.max(activities.length, 1)}
                      displayText={String(activeActivitiesCount)}
                      label={isAr ? 'أنشطة نشطة' : 'Active Programs'}
                    />
                  </div>
                </div>

                {/* Recent News */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#08203a] dark:text-white">
                      {isAr ? 'أحدث الأخبار' : 'Latest News'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#0284c7] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-sky-900/20 dark:border-sky-300/25 flex items-center justify-center text-center text-xs text-slate-500 dark:text-sky-100/70 px-3">
                      {isAr ? 'لا توجد أخبار منشورة حالياً.' : 'No news articles published yet.'}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {news.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-2 rounded-xl erth-glass-subtle"
                        >
                          <SafeImage
                            src={item.image}
                            alt={isAr ? item.title.ar : item.title.en}
                            className="w-11 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#08203a] dark:text-white line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-sky-100/60 tabular-nums">
                              {isAr ? item.date.ar : item.date.en}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Requests */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white">
                      {isAr ? 'الطلبات الأخيرة' : 'Recent Requests'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#073568] dark:text-[#38bdf8] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {requests.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#073568]/20 dark:border-sky-300/25 flex items-center justify-center text-center text-xs text-slate-500 dark:text-sky-100/70 px-3">
                      {isAr ? 'لا توجد طلبات تسجيل مسجلة حالياً.' : 'No requests submitted yet.'}
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {requests.slice(0, 3).map((req) => (
                        <div
                          key={req.id}
                          className="rounded-xl erth-glass-subtle px-3 py-2 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <AvatarIllustration
                              name={isAr ? req.applicantName.ar : req.applicantName.en}
                              gender={req.gender}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#073568] dark:text-white truncate">
                                {isAr ? req.applicantName.ar : req.applicantName.en}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-sky-100/60 tabular-nums">
                                {req.date}
                              </div>
                            </div>
                          </div>
                          {renderStatusBadge(req.status)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Admin Quick Actions Row */}
              <div className="rounded-2xl erth-glass erth-generative-surface p-5">
                <h3 className="font-display font-bold text-sm text-[#073568] dark:text-white mb-4">
                  {isAr ? 'إدارة سريعة' : 'Quick Management'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    type="button"
                    onClick={() => setModalMode('news')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#F28C28] dark:hover:border-[#FFA64D] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/30 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#073568] dark:text-white">
                      {isAr ? 'نشر خبر / إعلان' : 'Publish News'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#F28C28] dark:hover:border-[#FFA64D] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/30 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#073568] dark:text-white">
                      {isAr ? 'إضافة نشاط جديد' : 'Add Activity'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalMode('member')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#F28C28] dark:hover:border-[#FFA64D] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/30 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <UserPlus className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#073568] dark:text-white">
                      {isAr ? 'إضافة عضو جديد' : 'Add Member'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSidebarTab('requests')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#F28C28] dark:hover:border-[#FFA64D] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F28C28]/15 dark:bg-white/10 border border-[#F28C28]/30 text-[#F28C28] dark:text-[#FFA64D] flex items-center justify-center erth-3d-icon">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#073568] dark:text-white">
                      {isAr ? 'مراجعة الطلبات' : 'Review Requests'}
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* SUB-VIEWS FOR SIDEBAR NAVIGATION */}
          {sidebarTab === 'profile' && (
            <div className="rounded-2xl erth-glass p-6 space-y-5">
              {matchedMember ? (
                <>
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-sky-900/10 dark:border-sky-300/18">
                    <div className="flex items-center gap-4">
                      <ErthLogo size="md" />
                      <div>
                        <h3 className="font-display font-bold text-lg text-[#08203a] dark:text-white">
                          {isAr ? 'بطاقة العضوية الرقمية — نادي إرث' : 'Erth Club Digital ID'}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-sky-100/70 tabular-nums">
                          {isAr ? `تاريخ الانضمام: ${matchedMember.joinedDate}` : `Joined: ${matchedMember.joinedDate}`}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                      {isAr ? 'عضوية نشطة' : 'Active Membership'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-4 rounded-xl erth-glass-subtle">
                      <div className="text-xs text-slate-500 dark:text-sky-100/70">
                        {isAr ? 'الاسم الكامل' : 'Full Name'}
                      </div>
                      <div className="font-bold mt-1 text-[#08203a] dark:text-white">
                        {isAr ? matchedMember.name.ar : matchedMember.name.en}
                      </div>
                    </div>
                    <div className="p-4 rounded-xl erth-glass-subtle">
                      <div className="text-xs text-slate-500 dark:text-sky-100/70">
                        {isAr ? 'اللجنة' : 'Committee'}
                      </div>
                      <div className="font-bold mt-1 text-[#0284c7] dark:text-[#38bdf8]">
                        {isAr ? matchedMember.committee.ar : matchedMember.committee.en}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-8 text-center flex flex-col items-center gap-3">
                  <ErthLogo size="md" />
                  <h3 className="font-display font-bold text-lg text-[#08203a] dark:text-white">
                    {isAr ? 'لم تُصدر بطاقة عضوية بعد' : 'No Membership Profile Yet'}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-sky-100/80 max-w-md">
                    {isAr
                      ? 'قدّم طلب الانضمام عبر استمارة العضوية لإدراج بياناتك في سجل أعضاء نادي إرث.'
                      : 'Submit the membership application form to create your profile and digital club card.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('membership')}
                    className="mt-1 px-6 py-2.5 rounded-full erth-btn-vibrant text-xs font-bold cursor-pointer"
                  >
                    {isAr ? 'تقديم طلب العضوية' : 'Apply for Membership'}
                  </button>
                </div>
              )}
            </div>
          )}

          {sidebarTab === 'requests' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-[#073568] dark:text-white">
                  {isAr ? 'إدارة طلبات التسجيل' : 'Enrollment Requests'}
                </h3>
                <span className="text-xs text-slate-500 dark:text-sky-100/70 tabular-nums">
                  {requests.length} {isAr ? 'طلبات' : 'requests'}
                </span>
              </div>
              {requests.length === 0 ? (
                <div className="py-10 rounded-xl border border-dashed border-[#073568]/20 dark:border-sky-300/25 text-center text-sm text-slate-500 dark:text-sky-100/75">
                  {isAr
                    ? 'لا توجد طلبات تسجيل حالياً. ستظهر الطلبات هنا فور التسجيل في أي نشاط.'
                    : 'No enrollment requests yet. Submitted activity registrations will appear here.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl erth-glass-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <AvatarIllustration
                          name={isAr ? req.applicantName.ar : req.applicantName.en}
                          gender={req.gender}
                          size="sm"
                        />
                        <div>
                          <div className="font-bold text-sm text-[#073568] dark:text-white">
                            {isAr ? req.applicantName.ar : req.applicantName.en}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-sky-100/65 tabular-nums">
                            {isAr ? req.activityTitle.ar : req.activityTitle.en} · {req.date}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {renderStatusBadge(req.status)}
                        {activeRole !== 'member' && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateRequestStatus(req.id, 'approved');
                                showFeedback(isAr ? 'تم قبول الطلب.' : 'Request approved.');
                              }}
                              title={isAr ? 'قبول' : 'Approve'}
                              className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateRequestStatus(req.id, 'rejected');
                                showFeedback(isAr ? 'تم رفض الطلب.' : 'Request declined.');
                              }}
                              title={isAr ? 'رفض' : 'Decline'}
                              className="p-2 rounded-lg bg-slate-600 hover:bg-red-600 text-white cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {sidebarTab === 'activities' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-[#073568] dark:text-white">
                  {isAr ? 'الأنشطة الحالية والمسندة' : 'Club Activities'}
                </h3>
                {activeRole !== 'member' && (
                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة نشاط' : 'Add Activity'}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activities.map((act) => (
                  <div
                    key={act.id}
                    className="rounded-xl erth-glass-subtle erth-3d-card p-4 flex items-center gap-4"
                  >
                    <SafeImage
                      src={act.image}
                      alt={isAr ? act.title.ar : act.title.en}
                      className="w-20 h-16 rounded-lg object-cover shrink-0 erth-3d-frame"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-[#073568] dark:text-white truncate">
                        {isAr ? act.title.ar : act.title.en}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-sky-100/65 mt-0.5 tabular-nums">
                        {act.dateRange} · {act.participantsCount}/{act.capacity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(sidebarTab === 'members' || sidebarTab === 'participants' || sidebarTab === 'permissions') && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-[#073568] dark:text-white">
                  {sidebarTab === 'permissions'
                    ? isAr
                      ? 'صلاحيات الحسابات'
                      : 'Role Permissions'
                    : isAr
                      ? 'قائمة الأعضاء والمشاركين'
                      : 'Members & Participants'}
                </h3>
                {activeRole === 'admin' && (
                  <button
                    type="button"
                    onClick={() => setModalMode('member')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة عضو' : 'Add Member'}</span>
                  </button>
                )}
              </div>

              {members.length === 0 ? (
                <div className="py-10 rounded-xl border border-dashed border-sky-900/20 dark:border-sky-300/25 text-center text-sm text-slate-500 dark:text-sky-100/75">
                  {isAr
                    ? 'لا يوجد أعضاء مسجلون حالياً.'
                    : 'No registered members yet.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead>
                      <tr className="border-b border-sky-900/10 dark:border-sky-300/18 text-xs text-slate-500 dark:text-sky-200/75">
                        <th className="py-2.5 px-3 text-start">{isAr ? 'الاسم' : 'Name'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'اللجنة' : 'Committee'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'الدور' : 'Role'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'تاريخ الانضمام' : 'Joined'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sky-900/10 dark:divide-sky-300/18">
                      {members.map((m, idx) => (
                        <tr key={m.id}>
                          <td className="py-3 px-3 flex items-center gap-2.5">
                            <AvatarIllustration
                              name={isAr ? m.name.ar : m.name.en}
                              gender={m.gender}
                              variant={idx}
                              size="sm"
                            />
                            <div>
                              <div className="font-bold text-[#08203a] dark:text-white">
                                {isAr ? m.name.ar : m.name.en}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-sky-100/65 font-mono">{m.email}</div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-slate-600 dark:text-sky-50/85">
                            {isAr ? m.committee.ar : m.committee.en}
                          </td>
                          <td className="py-3 px-3 font-semibold text-[#f97316] dark:text-[#fb923c]">
                            {m.role === 'admin'
                              ? isAr
                                ? 'مدير الموقع'
                                : 'Admin'
                              : m.role === 'supervisor'
                                ? isAr
                                  ? 'مشرف نشاط'
                                  : 'Supervisor'
                                : isAr
                                  ? 'عضو'
                                  : 'Member'}
                          </td>
                          <td className="py-3 px-3 text-xs text-slate-500 dark:text-sky-100/65 tabular-nums">
                            {m.joinedDate}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {sidebarTab === 'news' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-[#073568] dark:text-white">
                  {isAr ? 'الإعلانات والأخبار' : 'News & Announcements'}
                </h3>
                {activeRole !== 'member' && (
                  <button
                    type="button"
                    onClick={() => setModalMode('news')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'نشر خبر جديد' : 'Publish News'}</span>
                  </button>
                )}
              </div>
              {news.length === 0 ? (
                <div className="py-10 rounded-xl border border-dashed border-[#073568]/20 dark:border-sky-300/25 text-center text-sm text-slate-500 dark:text-sky-100/75">
                  {isAr
                    ? 'لا توجد أخبار أو إعلانات منشورة حالياً.'
                    : 'No news or announcements published yet.'}
                </div>
              ) : (
                <div className="space-y-3">
                  {news.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl erth-glass-subtle p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <SafeImage
                          src={item.image}
                          alt={isAr ? item.title.ar : item.title.en}
                          className="w-16 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <div className="font-bold text-sm text-[#073568] dark:text-white">
                            {isAr ? item.title.ar : item.title.en}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-sky-100/65 tabular-nums">
                            {isAr ? item.categoryLabel.ar : item.categoryLabel.en} · {isAr ? item.date.ar : item.date.en}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="text-xs font-bold text-[#073568] dark:text-[#38bdf8] hover:underline cursor-pointer shrink-0"
                      >
                        {isAr ? 'عرض' : 'Open'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {sidebarTab === 'settings' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#073568] dark:text-white">
                {isAr ? 'إعدادات الحساب والموقع' : 'Account & Portal Settings'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-sky-100/80">
                {isAr
                  ? 'يتم حفظ تفضيلات اللغة والمظهر وتعديلات الأنشطة والطلبات تلقائياً في متصفحك.'
                  : 'Language preferences, theme mode, and club updates are saved automatically.'}
              </p>
              <button
                type="button"
                onClick={() => showFeedback(isAr ? 'تم حفظ الإعدادات بنجاح.' : 'Settings saved.')}
                className="px-6 py-2.5 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer"
              >
                {isAr ? 'حفظ التغييرات' : 'Save Preferences'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Action Modal (Publish News / Add Activity / Add Member) */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#031934]/78 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl erth-glass erth-generative-surface p-6">
            <div className="flex items-center justify-between border-b border-[#073568]/12 dark:border-sky-300/18 pb-3 mb-4">
              <h3 className="font-display font-bold text-base text-[#073568] dark:text-white">
                {modalMode === 'news'
                  ? isAr
                    ? 'نشر خبر / إعلان جديد'
                    : 'Publish News / Announcement'
                  : modalMode === 'activity'
                    ? isAr
                      ? 'إضافة نشاط جديد'
                      : 'Add New Activity'
                    : isAr
                      ? 'إضافة عضو جديد'
                      : 'Add New Member'}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1 rounded-lg hover:bg-[#073568]/8 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#073568] dark:text-sky-50 mb-1.5">
                  {modalMode === 'member'
                    ? isAr
                      ? 'اسم العضو'
                      : 'Member Name'
                    : isAr
                      ? 'العنوان'
                      : 'Title'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 bg-white/80 dark:bg-[#031934]/60 text-sm text-[#073568] dark:text-white focus:outline-none focus:border-[#F28C28] dark:focus:border-[#F28C28] transition-colors"
                />
              </div>

              {modalMode === 'activity' && (
                <div>
                  <label className="block text-xs font-bold text-[#073568] dark:text-sky-50 mb-1.5">
                    {isAr ? 'المجال' : 'Category'}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ActivityCategoryId)}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 bg-white/80 dark:bg-[#031934]/60 dark:[&>option]:bg-[#041d38] dark:[&>option]:text-white text-sm text-[#073568] dark:text-white focus:outline-none focus:border-[#F28C28] dark:focus:border-[#F28C28] transition-colors"
                  >
                    {ACTIVITY_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {isAr ? c.name.ar : c.name.en}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {modalMode === 'member' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-[#073568] dark:text-sky-50 mb-1.5">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      required
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-10 px-3.5 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 bg-white/80 dark:bg-[#031934]/60 text-sm text-[#073568] dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-100/45 focus:outline-none focus:border-[#F28C28] dark:focus:border-[#F28C28] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#073568] dark:text-sky-50 mb-1.5">
                      {isAr ? 'الصلاحية' : 'Role'}
                    </label>
                    <select
                      value={newMemberRole}
                      onChange={(e) => setNewMemberRole(e.target.value as AccountRole)}
                      className="w-full h-10 px-3.5 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 bg-white/80 dark:bg-[#031934]/60 dark:[&>option]:bg-[#041d38] dark:[&>option]:text-white text-sm text-[#073568] dark:text-white focus:outline-none focus:border-[#F28C28] dark:focus:border-[#F28C28] transition-colors"
                    >
                      <option value="member">{isAr ? 'عضو' : 'Member'}</option>
                      <option value="supervisor">{isAr ? 'مشرف نشاط' : 'Supervisor'}</option>
                      <option value="admin">{isAr ? 'مدير الموقع' : 'Admin'}</option>
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-[#073568] dark:text-sky-50 mb-1.5">
                    {isAr ? 'التفاصيل' : 'Description'}
                  </label>
                  <textarea
                    rows={3}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full p-3 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 bg-white/80 dark:bg-[#031934]/60 text-sm text-[#073568] dark:text-white focus:outline-none focus:border-[#F28C28] dark:focus:border-[#F28C28] transition-colors"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-4 py-2 rounded-xl border border-[#073568]/15 dark:border-sky-300/25 text-xs font-semibold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'حفظ' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
