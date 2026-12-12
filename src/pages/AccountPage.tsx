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
  news: NewsArticle[];
  requests: EnrollmentRequest[];
  members: ClubMemberRecord[];
  onUpdateRequestStatus: (id: string, status: RequestStatus) => void;
  onAddActivity: (activity: Omit<ClubActivity, 'id' | 'participantsCount'>) => void;
  onPublishNews: (article: Omit<NewsArticle, 'id'>) => void;
  onAddMember: (member: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>) => void;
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
            className="text-slate-200 dark:text-sky-400/25"
          />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="#f97316"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <span className="absolute font-display font-extrabold text-lg text-slate-900 dark:text-white tabular-nums">
          {displayText}
        </span>
      </div>
      <span className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-snug max-w-[110px]">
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
  news,
  requests,
  members,
  onUpdateRequestStatus,
  onAddActivity,
  onPublishNews,
  onAddMember,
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
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/35">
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

  // Sidebar Items per Role (Matching Screenshot 5)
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

  const profileInfo =
    activeRole === 'member'
      ? {
          greeting: isAr ? 'مرحباً أحمد' : 'Welcome, Ahmed',
          roleSubtitle: isAr ? 'عضو في نادي إرث' : 'Member at Erth Club',
          gender: 'male' as const,
          variant: 0,
        }
      : activeRole === 'supervisor'
        ? {
            greeting: isAr ? 'مرحباً خالد' : 'Welcome, Khalid',
            roleSubtitle: isAr ? 'مشرف نشاط - فريق الندوات' : 'Activity Supervisor - Seminars Team',
            gender: 'male' as const,
            variant: 1,
          }
        : {
            greeting: isAr ? 'مرحباً سارة' : 'Welcome, Sara',
            roleSubtitle: isAr ? 'مدير الموقع' : 'Site Administrator',
            gender: 'female' as const,
            variant: 2,
          };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (modalMode === 'news') {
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
        quote: { ar: '« نادي إرث .. إبداع وتواصل وبناء »', en: '"Erth Club .. Create, Connect, Build"' },
        date: { ar: '12 مايو 2025', en: 'May 12, 2025' },
        author: { ar: 'إدارة النادي', en: 'Club Administration' },
        image: IMAGES.workshopSeminar,
        gallery: [IMAGES.workshopSeminar, IMAGES.clubBuilding, IMAGES.techAward, IMAGES.outdoorTeam],
      });
      showFeedback(isAr ? 'تم نشر الخبر بنجاح!' : 'News published successfully!');
    } else if (modalMode === 'activity') {
      onAddActivity({
        category: newCategory,
        title: { ar: newTitle.trim(), en: newTitle.trim() },
        description: {
          ar: newDesc.trim() || 'برنامج شبابي تفاعلي ضمن خطة نادي إرث.',
          en: newDesc.trim() || 'Interactive youth program within Erth Club.',
        },
        schedule: { ar: 'الأربعاء · 6:00 م', en: 'Wednesdays · 6:00 PM' },
        dateRange: '2025/05/20 - 2025/06/20',
        supervisor: { ar: 'أ. خالد السالم', en: 'Khalid Al-Salem' },
        capacity: 40,
        image: IMAGES.outdoorTeam,
        location: { ar: 'مقر نادي إرث', en: 'Erth Club HQ' },
        status: 'active',
      });
      showFeedback(isAr ? 'تمت إضافة النشاط بنجاح!' : 'Activity created successfully!');
    } else if (modalMode === 'member') {
      onAddMember({
        name: { ar: newTitle.trim(), en: newTitle.trim() },
        email: newMemberEmail.trim() || 'member@erth-club.org',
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

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Role Switcher Banner (Member / Supervisor / Site Manager from Screenshot 5) */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ErthLogo size="sm" />
          <div>
            <h1 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
              {isAr ? 'بوابة الحسابات والصلاحيات — نادي إرث' : 'Erth Club Account Portals'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'استعرض واجهة العضو، مشرف النشاط، ومدير الموقع بشكل تفاعلي'
                : 'Switch seamlessly between Member, Activity Supervisor, and Site Manager portals'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-[#03172e]/90 border border-slate-200 dark:border-cyan-400/30 p-1.5 rounded-xl">
          <button
            type="button"
            onClick={() => switchRole('member')}
            className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              activeRole === 'member'
                ? 'bg-[#f97316] text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-[#f97316]'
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
                ? 'bg-[#f97316] text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-[#f97316]'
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
                ? 'bg-[#f97316] text-white shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-[#f97316]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{isAr ? 'حساب مدير الموقع' : 'Site Admin'}</span>
          </button>
        </div>
      </div>

      {feedbackBanner && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{feedbackBanner}</span>
        </div>
      )}

      {/* Main Dashboard Grid: Sidebar + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Role Sidebar */}
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-3 flex flex-col justify-between">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = sidebarTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSidebarTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/40'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#082d52]/90'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{isAr ? item.ar : item.en}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-3 border-t border-slate-200 dark:border-sky-400/20">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace Panel */}
        <div className="lg:col-span-9 space-y-5">
          {/* Profile Greeting Header Banner (matching Screenshot 5) */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-cyan-400/35 h-32 sm:h-36 flex items-center px-6 bg-[#021428]">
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
                  ? 'bg-gradient-to-l from-[#021428]/95 via-[#041d38]/70 to-transparent'
                  : 'bg-gradient-to-r from-[#021428]/95 via-[#041d38]/70 to-transparent'
              }`}
            />

            <div className="relative z-10 flex items-center gap-4">
              <AvatarIllustration
                name={profileInfo.greeting}
                gender={profileInfo.gender}
                variant={profileInfo.variant}
                size="lg"
              />
              <div>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                  {profileInfo.greeting}
                </h2>
                <p className="text-xs sm:text-sm text-sky-200 mt-0.5">
                  {profileInfo.roleSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* VIEW 1: OVERVIEW (Default home for each of the 3 roles matching Screenshot 5) */}
          {sidebarTab === 'overview' && activeRole === 'member' && (
            <>
              {/* Member KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <Bell className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'إشعارات جديدة' : 'New Notifications'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    3
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'طلبات التسجيل' : 'Enrollment Requests'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    {requests.length}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'الأنشطة المسجلة' : 'Enrolled Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    5
                  </span>
                </div>
              </div>

              {/* Member 3 Cards Row: Latest Announcements | Request Status | Enrolled Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Announcements */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'آخر الإعلانات والأخبار' : 'Latest Announcements'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {news.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="w-full flex items-center gap-3 text-start hover:bg-slate-50 dark:hover:bg-[#082d52]/90 p-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        <SafeImage
                          src={item.image}
                          alt={isAr ? item.title.ar : item.title.en}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                            {isAr ? item.title.ar : item.title.en}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            {isAr ? item.date.ar : item.date.en}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Request Status */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'حالة طلبات التسجيل' : 'Enrollment Status'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {requests.slice(0, 3).map((req) => (
                      <div
                        key={req.id}
                        className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 px-3.5 py-2.5 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {isAr ? req.activityTitle.ar : req.activityTitle.en}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {req.date}
                          </div>
                        </div>
                        {renderStatusBadge(req.status)}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enrolled Activities */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'الأنشطة التي سجلت فيها' : 'Registered Activities'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onNavigate('activities')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activities.slice(0, 4).map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => onNavigate('activities')}
                        className="rounded-xl overflow-hidden border border-slate-200 dark:border-cyan-400/25 bg-slate-50 dark:bg-[#041d38]/85 text-start hover:border-[#f97316] transition-colors cursor-pointer"
                      >
                        <SafeImage
                          src={act.image}
                          alt={isAr ? act.title.ar : act.title.en}
                          className="w-full h-16 object-cover"
                        />
                        <div className="p-2">
                          <div className="text-[11px] font-bold text-slate-900 dark:text-white line-clamp-1">
                            {isAr ? act.title.ar : act.title.en}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                            {act.dateRange.split(' - ')[0]}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* VIEW 2: SUPERVISOR OVERVIEW */}
          {sidebarTab === 'overview' && activeRole === 'supervisor' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'الأنشطة المسندة إليك' : 'Assigned Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    3
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'المشاركون' : 'Participants'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    87
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'إدارة الأنشطة الجديدة' : 'New Activity Drafts'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="px-3 py-1.5 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_20px_rgba(249,115,22,0.45)] text-xs font-bold cursor-pointer"
                  >
                    {isAr ? 'إضافة +' : 'Add +'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Quick Stats Rings */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'إحصائيات سريعة' : 'Quick Stats'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('participants')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <CircularRing
                      value={3}
                      max={5}
                      displayText="3"
                      label={isAr ? 'أنشطة نشطة' : 'Active'}
                    />
                    <CircularRing
                      value={pendingCount}
                      max={10}
                      displayText={String(pendingCount)}
                      label={isAr ? 'طلبات قيد المراجعة' : 'Pending'}
                    />
                    <CircularRing
                      value={42}
                      max={60}
                      displayText="42"
                      label={isAr ? 'مشاركون أنشطتك' : 'Attendees'}
                    />
                  </div>
                </div>

                {/* Recent Submissions */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'آخر المشاركات والأنشطة' : 'Recent Activity Reports'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {news.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2 rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85"
                      >
                        <SafeImage
                          src={item.image}
                          alt={isAr ? item.title.ar : item.title.en}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                            {isAr ? item.title.ar : item.title.en}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                            {isAr ? item.date.ar : item.date.en}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Assigned Current Activities */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'الأنشطة الحالية' : 'Current Activities'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('activities')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {activities.slice(0, 3).map((act) => (
                      <div
                        key={act.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                            {isAr ? act.title.ar : act.title.en}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                            {act.dateRange}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSidebarTab('activities')}
                          className="px-3 py-1.5 rounded-lg border border-[#f97316] text-[#f97316] hover:bg-[#f97316] hover:text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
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
                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'إجمالي الأعضاء' : 'Total Members'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    {243 + members.length}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/15 text-sky-500 flex items-center justify-center">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'الأنشطة الكلية' : 'Total Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    {activities.length + 2}
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:to-[#031931]/96 backdrop-blur-xl shadow-[0_8px_24px_rgba(2,10,24,0.22)] dark:shadow-[0_12px_32px_rgba(2,10,24,0.48),inset_0_1px_0_rgba(56,189,248,0.2)] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-[#223042]/90 border border-orange-200 dark:border-sky-300/20 text-[#f97316] flex items-center justify-center">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      {isAr ? 'الأخبار والإعلانات' : 'News & Posts'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-slate-900 dark:text-white tabular-nums">
                    {news.length + 14}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Site Analytics */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-5">
                    {isAr ? 'إحصائيات الموقع' : 'Site Analytics'}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <CircularRing
                      value={78}
                      max={100}
                      displayText="78%"
                      label={isAr ? 'معدل المشاركة' : 'Participation Rate'}
                    />
                    <CircularRing
                      value={8}
                      max={12}
                      displayText="8"
                      label={isAr ? 'أنشطة نشطة' : 'Active Programs'}
                    />
                  </div>
                </div>

                {/* Recent News */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'أحدث الأخبار' : 'Latest News'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {news.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2 rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85"
                      >
                        <SafeImage
                          src={item.image}
                          alt={isAr ? item.title.ar : item.title.en}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                            {isAr ? item.title.ar : item.title.en}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {isAr ? item.date.ar : item.date.en}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Requests with Interactive Actions */}
                <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {isAr ? 'الطلبات الأخيرة' : 'Recent Requests'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#f97316] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {requests.slice(0, 3).map((req) => (
                      <div
                        key={req.id}
                        className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 px-3 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <AvatarIllustration
                            name={isAr ? req.applicantName.ar : req.applicantName.en}
                            gender={req.gender}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {isAr ? req.applicantName.ar : req.applicantName.en}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {req.date}
                            </div>
                          </div>
                        </div>
                        {renderStatusBadge(req.status)}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Admin Quick Actions Row (matching Screenshot 5 bottom left) */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-5">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-4">
                  {isAr ? 'إدارة سريعة' : 'Quick Management'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    type="button"
                    onClick={() => setModalMode('news')}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] p-4 flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                  >
                    <Megaphone className="w-6 h-6 text-[#f97316]" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'نشر خبر / إعلان' : 'Publish News'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] p-4 flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                  >
                    <Calendar className="w-6 h-6 text-[#f97316]" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'إضافة نشاط جديد' : 'Add Activity'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalMode('member')}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] p-4 flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                  >
                    <UserPlus className="w-6 h-6 text-[#f97316]" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'إضافة عضو جديد' : 'Add Member'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSidebarTab('requests')}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 hover:border-[#f97316] p-4 flex flex-col items-center gap-2 text-center transition-colors cursor-pointer"
                  >
                    <ClipboardList className="w-6 h-6 text-[#f97316]" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {isAr ? 'مراجعة الطلبات' : 'Review Requests'}
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* SUB-VIEWS FOR SIDEBAR NAVIGATION */}
          {sidebarTab === 'profile' && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 space-y-5">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-sky-400/20">
                <div className="flex items-center gap-4">
                  <ErthLogo size="md" />
                  <div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {isAr ? 'بطاقة العضوية الرقمية — نادي إرث' : 'Erth Club Digital ID'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-sky-200/70 tabular-nums">
                      {isAr ? 'رقم العضوية: ERTH-2025-0148' : 'Member ID: ERTH-2025-0148'}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  {isAr ? 'عضوية نشطة' : 'Active Membership'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-[#041d38]/85 border border-slate-200 dark:border-cyan-400/25">
                  <div className="text-xs text-slate-500 dark:text-[#9cb8d4]">
                    {isAr ? 'الاسم الكامل' : 'Full Name'}
                  </div>
                  <div className="font-bold mt-1 text-slate-900 dark:text-white">
                    {isAr ? 'أحمد محمد العتيبي' : 'Ahmed Mohammed Al-Otaibi'}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50/90 dark:bg-[#041d38]/85 border border-slate-200 dark:border-cyan-400/25">
                  <div className="text-xs text-slate-500 dark:text-[#9cb8d4]">
                    {isAr ? 'اللجنة' : 'Committee'}
                  </div>
                  <div className="font-bold mt-1 text-[#f97316]">
                    {isAr ? 'اللجنة الثقافية والتقنية' : 'Cultural & Tech Committee'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {sidebarTab === 'requests' && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'إدارة طلبات التسجيل' : 'Enrollment Requests'}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {requests.length} {isAr ? 'طلبات' : 'requests'}
                </span>
              </div>
              <div className="space-y-3">
                {requests.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <AvatarIllustration
                        name={isAr ? req.applicantName.ar : req.applicantName.en}
                        gender={req.gender}
                        size="sm"
                      />
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {isAr ? req.applicantName.ar : req.applicantName.en}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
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
                            className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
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
            </div>
          )}

          {sidebarTab === 'activities' && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'الأنشطة الحالية والمسندة' : 'Club Activities'}
                </h3>
                {activeRole !== 'member' && (
                  <button
                    type="button"
                    onClick={() => setModalMode('activity')}
                    className="px-4 py-2 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_20px_rgba(249,115,22,0.45)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-center gap-4"
                  >
                    <SafeImage
                      src={act.image}
                      alt={isAr ? act.title.ar : act.title.en}
                      className="w-20 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {isAr ? act.title.ar : act.title.en}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                        {act.dateRange} · {act.participantsCount}/{act.capacity}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(sidebarTab === 'members' || sidebarTab === 'participants' || sidebarTab === 'permissions') && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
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
                    className="px-4 py-2 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_20px_rgba(249,115,22,0.45)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة عضو' : 'Add Member'}</span>
                  </button>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-sky-400/20 text-xs text-slate-500 dark:text-sky-200/75">
                      <th className="py-2.5 px-3 text-start">{isAr ? 'الاسم' : 'Name'}</th>
                      <th className="py-2.5 px-3 text-start">{isAr ? 'اللجنة' : 'Committee'}</th>
                      <th className="py-2.5 px-3 text-start">{isAr ? 'الدور' : 'Role'}</th>
                      <th className="py-2.5 px-3 text-start">{isAr ? 'تاريخ الانضمام' : 'Joined'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-sky-400/15">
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
                            <div className="font-bold text-slate-900 dark:text-white">
                              {isAr ? m.name.ar : m.name.en}
                            </div>
                            <div className="text-xs text-slate-500 font-mono">{m.email}</div>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-300">
                          {isAr ? m.committee.ar : m.committee.en}
                        </td>
                        <td className="py-3 px-3 font-semibold text-[#f97316]">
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
                        <td className="py-3 px-3 text-xs text-slate-500 tabular-nums">
                          {m.joinedDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {sidebarTab === 'news' && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {isAr ? 'الإعلانات والأخبار' : 'News & Announcements'}
                </h3>
                {activeRole !== 'member' && (
                  <button
                    type="button"
                    onClick={() => setModalMode('news')}
                    className="px-4 py-2 rounded-lg bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_20px_rgba(249,115,22,0.45)] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'نشر خبر جديد' : 'Publish News'}</span>
                  </button>
                )}
              </div>
              <div className="space-y-3">
                {news.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-slate-50/90 dark:bg-[#041d38]/85 p-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <SafeImage
                        src={item.image}
                        alt={isAr ? item.title.ar : item.title.en}
                        className="w-16 h-12 rounded-lg object-cover shrink-0"
                      />
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">
                          {isAr ? item.title.ar : item.title.en}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {isAr ? item.categoryLabel.ar : item.categoryLabel.en} · {isAr ? item.date.ar : item.date.en}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('news')}
                      className="text-xs font-bold text-[#f97316] hover:underline cursor-pointer shrink-0"
                    >
                      {isAr ? 'عرض' : 'Open'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {sidebarTab === 'settings' && (
            <div className="rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/85 dark:bg-gradient-to-b dark:from-[#073058]/92 dark:via-[#052342]/94 dark:to-[#031931]/96 backdrop-blur-2xl shadow-[0_12px_36px_rgba(2,10,24,0.28)] dark:shadow-[0_18px_48px_rgba(2,10,24,0.55),inset_0_1px_0_rgba(56,189,248,0.22)] p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {isAr ? 'إعدادات الحساب والموقع' : 'Account & Portal Settings'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {isAr
                  ? 'يتم حفظ تفضيلات اللغة والمظهر وتعديلات الأنشطة والطلبات تلقائياً في متصفحك.'
                  : 'Language preferences, theme mode, and club updates are saved automatically.'}
              </p>
              <button
                type="button"
                onClick={() => showFeedback(isAr ? 'تم حفظ الإعدادات بنجاح.' : 'Settings saved.')}
                className="px-6 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ff7f24] text-white shadow-[0_6px_20px_rgba(249,115,22,0.45)] text-xs font-bold cursor-pointer"
              >
                {isAr ? 'حفظ التغييرات' : 'Save Preferences'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Action Modal (Publish News / Add Activity / Add Member) */}
      {modalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020c1b]/75 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-slate-200/80 dark:border-cyan-400/35 bg-white/95 dark:bg-gradient-to-b dark:from-[#073058]/95 dark:via-[#052342]/96 dark:to-[#031931]/98 backdrop-blur-2xl p-6 shadow-[0_20px_50px_rgba(2,10,24,0.65),inset_0_1px_0_rgba(56,189,248,0.22)]">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-cyan-400/20 pb-3 mb-4">
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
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
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#082d52] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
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
                  className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                />
              </div>

              {modalMode === 'activity' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'المجال' : 'Category'}
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ActivityCategoryId)}
                    className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 dark:[&>option]:bg-[#052342] dark:[&>option]:text-white text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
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
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      placeholder="user@erth-club.org"
                      className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/50 focus:outline-none focus:border-[#f97316]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                      {isAr ? 'الصلاحية' : 'Role'}
                    </label>
                    <select
                      value={newMemberRole}
                      onChange={(e) => setNewMemberRole(e.target.value as AccountRole)}
                      className="w-full h-10 px-3.5 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 dark:[&>option]:bg-[#052342] dark:[&>option]:text-white text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                    >
                      <option value="member">{isAr ? 'عضو' : 'Member'}</option>
                      <option value="supervisor">{isAr ? 'مشرف نشاط' : 'Supervisor'}</option>
                      <option value="admin">{isAr ? 'مدير الموقع' : 'Admin'}</option>
                    </select>
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
                    {isAr ? 'التفاصيل' : 'Description'}
                  </label>
                  <textarea
                    rows={3}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-cyan-400/30 bg-slate-50 dark:bg-[#03172e]/90 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#f97316]"
                  />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-cyan-400/30 text-xs font-semibold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#f97316] hover:bg-[#ff7f24] text-white text-xs font-bold shadow-[0_6px_22px_rgba(249,115,22,0.45)] cursor-pointer"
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
