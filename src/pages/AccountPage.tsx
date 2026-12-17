import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  Edit3,
  FileText,
  Home,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Plus,
  QrCode,
  Settings,
  Shield,
  Sparkles,
  Trash2,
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
import { MotionModal } from '../components/MotionModal';

interface AccountPageProps {
  language: Language;
  activeRole: AccountRole;
  onSelectRole: (role: AccountRole) => void;
  activities: ClubActivity[];
  enrolledActivityIds: string[];
  registeredEventIds?: string[];
  news: NewsArticle[];
  requests: EnrollmentRequest[];
  members: ClubMemberRecord[];
  userEmail?: string;
  onUpdateRequestStatus: (id: string, status: RequestStatus) => void;
  onWithdrawRequest?: (id: string) => void;
  onAddActivity: (activity: Omit<ClubActivity, 'id' | 'participantsCount'>) => void;
  onPublishNews: (article: Omit<NewsArticle, 'id'>) => void;
  onAddMember: (member: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>) => void;
  onUpdateMemberProfile?: (
    memberId: string | null,
    updates: {
      fullName: string;
      age?: string;
      phone?: string;
      email: string;
      city?: string;
      bio?: string;
      avatarDataUrl?: string;
    }
  ) => void;
  onSignOut?: () => void;
  onNavigate: (page: PageId) => void;
}

const QR_MATRIX: number[][] = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0],
  [1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1],
  [0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1],
];

const MemberQrSvg: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 21 21" className={className} aria-hidden="true" shapeRendering="crispEdges">
    <rect width="21" height="21" fill="#ffffff" />
    {QR_MATRIX.map((row, rIdx) =>
      row.map((cell, cIdx) =>
        cell === 1 ? (
          <rect key={`${rIdx}-${cIdx}`} x={cIdx} y={rIdx} width={1} height={1} fill="#012041" />
        ) : null
      )
    )}
  </svg>
);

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
            className="text-[#0877C9]/25"
          />
          <circle
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke="#FF8A00"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dashOffset}
            className="t-ring-progress"
            style={{ filter: 'drop-shadow(0 0 6px rgba(255, 138, 0, 0.45))' }}
          />
        </svg>
        <span className="absolute font-display font-extrabold text-lg text-[#012041] dark:text-[#F4F7FB] tabular-nums">
          {displayText}
        </span>
      </div>
      <span className="text-xs font-medium text-[#3E5C7A] dark:text-[#AFC4D8] leading-snug max-w-[110px]">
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
  registeredEventIds = [],
  news,
  requests,
  members,
  userEmail = '',
  onUpdateRequestStatus,
  onWithdrawRequest,
  onAddActivity,
  onPublishNews,
  onAddMember,
  onUpdateMemberProfile,
  onSignOut,
  onNavigate,
}) => {
  const [sidebarTab, setSidebarTab] = useState<string>('overview');
  const [modalMode, setModalMode] = useState<'news' | 'activity' | 'member' | null>(null);
  const [cachedModalMode, setCachedModalMode] = useState<'news' | 'activity' | 'member'>('news');
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [requestFilter, setRequestFilter] = useState<'all' | RequestStatus>('all');
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const openQuickModal = (mode: 'news' | 'activity' | 'member') => {
    setCachedModalMode(mode);
    setModalMode(mode);
  };

  // Quick modal states
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<ActivityCategoryId>('cultural');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<AccountRole>('member');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Member profile editing states
  const [editFullName, setEditFullName] = useState('');
  const [editAge, setEditAge] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editBio, setEditBio] = useState('');

  // Account settings password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [shakePassword, setShakePassword] = useState(false);

  const isAr = language === 'ar';

  const triggerPasswordShake = () => {
    setShakePassword(false);
    requestAnimationFrame(() => setShakePassword(true));
  };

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
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isAr ? 'مقبول' : 'Approved'}</span>
        </span>
      );
    }
    if (status === 'pending') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#FF8A00]/15 text-[#D97400] dark:text-[#FF8A00] border border-[#FF8A00]/45">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isAr ? 'قيد المراجعة' : 'Pending'}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#012B54]/12 dark:bg-[#012B54]/70 text-[#3E5C7A] dark:text-[#AFC4D8] border border-[#0877C9]/30">
        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{isAr ? 'مرفوض' : 'Declined'}</span>
      </span>
    );
  };

  // Sidebar Items per Role
  const sidebarItems =
    activeRole === 'member'
      ? [
          { id: 'overview', ar: 'الصفحة الرئيسية', en: 'Dashboard Home', icon: Home },
          { id: 'profile', ar: 'معلوماتي الشخصية', en: 'My Profile', icon: User },
          { id: 'activities', ar: 'أنشطتي', en: 'My Activities', icon: Calendar },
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

  const memberDisplayName = matchedMember
    ? isAr
      ? matchedMember.name.ar
      : matchedMember.name.en
    : isAr
      ? 'عضو نادي إرث'
      : 'Erth Club Member';
  const memberAge = matchedMember?.age?.trim()
    ? isAr
      ? `${matchedMember.age} سنة`
      : `${matchedMember.age} yrs`
    : isAr
      ? '18 سنة'
      : '18 yrs';
  const memberPhone = matchedMember?.phone?.trim() || '+213 550 123 456';
  const memberEmail = matchedMember?.email || userEmail || 'member@erth-club.org';
  const memberCity =
    matchedMember?.city?.trim() || (isAr ? 'سوق أهراس، الجزائر' : 'Souk Ahras, Algeria');
  const memberJoinedDate =
    matchedMember?.joinedDate || new Date().toISOString().slice(0, 10).replace(/-/g, '/');
  const memberIdCode = matchedMember
    ? `ERTH-${matchedMember.id.replace(/\D/g, '').slice(-6).padStart(6, '0')}`
    : 'ERTH-202642';
  const memberCommittee = matchedMember
    ? isAr
      ? matchedMember.committee.ar
      : matchedMember.committee.en
    : isAr
      ? 'اللجنة الثقافية'
      : 'Cultural Committee';

  const openEditProfileModal = () => {
    setEditFullName(matchedMember ? (isAr ? matchedMember.name.ar : matchedMember.name.en) : '');
    setEditAge(matchedMember?.age || '18');
    setEditPhone(matchedMember?.phone || '');
    setEditEmail(matchedMember?.email || userEmail || '');
    setEditCity(matchedMember?.city || (isAr ? 'سوق أهراس، الجزائر' : 'Souk Ahras, Algeria'));
    setEditBio(matchedMember?.bio || '');
    setEditProfileOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFullName.trim()) return;
    onUpdateMemberProfile?.(matchedMember?.id ?? null, {
      fullName: editFullName.trim(),
      age: editAge.trim(),
      phone: editPhone.trim(),
      email: editEmail.trim() || memberEmail,
      city: editCity.trim(),
      bio: editBio.trim(),
    });
    setEditProfileOpen(false);
    showFeedback(isAr ? 'تم تحديث بيانات العضو بنجاح!' : 'Member profile updated successfully!');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showFeedback(
        isAr
          ? 'يرجى اختيار صورة بحجم أقل من 2 ميغابايت.'
          : 'Please choose an image smaller than 2 MB.'
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      onUpdateMemberProfile?.(matchedMember?.id ?? null, {
        fullName: matchedMember ? (isAr ? matchedMember.name.ar : matchedMember.name.en) : memberDisplayName,
        age: matchedMember?.age,
        phone: matchedMember?.phone,
        email: memberEmail,
        city: matchedMember?.city,
        bio: matchedMember?.bio,
        avatarDataUrl: dataUrl,
      });
      showFeedback(isAr ? 'تم تحديث الصورة الشخصية بنجاح!' : 'Profile photo updated!');
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadMembershipCard = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 680;
      canvas.height = 380;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const grad = ctx.createLinearGradient(0, 0, 680, 380);
      grad.addColorStop(0, '#012041');
      grad.addColorStop(0.55, '#012B54');
      grad.addColorStop(1, '#0877C9');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 680, 380);

      // Accent stripe
      ctx.fillStyle = '#FF8A00';
      ctx.fillRect(0, 0, 680, 10);
      ctx.fillRect(0, 370, 680, 10);

      // Border inset
      ctx.strokeStyle = 'rgba(8, 119, 201, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 24, 640, 332);

      // Club Title
      ctx.fillStyle = '#FF8A00';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('ERTH CLUB | نادي إرث', 44, 68);

      ctx.fillStyle = '#F4F7FB';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(memberDisplayName, 44, 130);

      ctx.fillStyle = '#AFC4D8';
      ctx.font = '16px sans-serif';
      ctx.fillText(`${isAr ? 'عضو في نادي إرث' : 'Club Member'} — ${memberCommittee}`, 44, 165);

      ctx.fillStyle = '#F4F7FB';
      ctx.font = 'bold 15px monospace';
      ctx.fillText(`ID: ${memberIdCode}`, 44, 232);
      ctx.fillText(`JOINED: ${memberJoinedDate}`, 44, 262);
      ctx.fillText(`EMAIL: ${memberEmail}`, 44, 292);

      // QR Matrix Block
      const qrSize = 126;
      const qrX = 500;
      const qrY = 125;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);
      const cell = qrSize / 21;
      ctx.fillStyle = '#012041';
      QR_MATRIX.forEach((row, r) => {
        row.forEach((v, c) => {
          if (v === 1) ctx.fillRect(qrX + c * cell, qrY + r * cell, cell, cell);
        });
      });

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `erth-card-${memberIdCode.toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showFeedback(
        isAr ? 'تم تحميل بطاقة العضوية الرقمية بنجاح!' : 'Digital membership card downloaded!'
      );
    } catch {
      showFeedback(
        isAr ? 'تعذر إنشاء ملف البطاقة، حاول مجدداً.' : 'Could not export card image.'
      );
    }
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError(isAr ? 'يرجى تعبئة جميع حقول كلمة المرور.' : 'Please fill all password fields.');
      triggerPasswordShake();
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError(
        isAr
          ? 'يجب أن تتكون كلمة المرور الجديدة من 6 أحرف على الأقل.'
          : 'New password must be at least 6 characters.'
      );
      triggerPasswordShake();
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError(isAr ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      triggerPasswordShake();
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showFeedback(isAr ? 'تم تحديث كلمة المرور بنجاح.' : 'Password updated successfully.');
  };

  const profileInfo =
    activeRole === 'member'
      ? {
          greeting: memberDisplayName,
          roleSubtitle: isAr ? 'عضو في نادي إرث' : 'Member at Erth Club',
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
            <h1 className="font-display font-bold text-base sm:text-lg text-[#012041] dark:text-[#F4F7FB]">
              {isAr ? 'بوابة الحسابات والصلاحيات — نادي إرث' : 'Erth Club Account Portals'}
            </h1>
            <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
              {isAr
                ? 'استعرض واجهة العضو، مشرف النشاط، ومدير الموقع بشكل تفاعلي'
                : 'Switch seamlessly between Member, Activity Supervisor, and Site Manager portals'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-[#FFFFFF]/82 dark:bg-[#012041]/80 border border-[#0877C9]/30 dark:border-[#0877C9]/45 p-1.5 rounded-xl">
          <button
            type="button"
            aria-pressed={activeRole === 'member'}
            onClick={() => switchRole('member')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap t-press ${
              activeRole === 'member'
                ? 'erth-btn-vibrant'
                : 'text-[#012041] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00]'
            }`}
          >
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'حساب عضو' : 'Member'}</span>
          </button>

          <button
            type="button"
            aria-pressed={activeRole === 'supervisor'}
            onClick={() => switchRole('supervisor')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap t-press ${
              activeRole === 'supervisor'
                ? 'erth-btn-vibrant'
                : 'text-[#012041] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'حساب مشرف نشاط' : 'Supervisor'}</span>
          </button>

          <button
            type="button"
            aria-pressed={activeRole === 'admin'}
            onClick={() => switchRole('admin')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap t-press ${
              activeRole === 'admin'
                ? 'erth-btn-vibrant'
                : 'text-[#012041] dark:text-[#AFC4D8] hover:text-[#D97400] dark:hover:text-[#FF8A00]'
            }`}
          >
            <Settings className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'حساب مدير الموقع' : 'Site Admin'}</span>
          </button>
        </div>
      </div>

      {feedbackBanner && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 backdrop-blur-md px-4 py-3 flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-200 t-toast-enter"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{feedbackBanner}</span>
        </div>
      )}

      {/* Main Dashboard Grid: Sidebar + Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Role Sidebar */}
        <aside aria-label={isAr ? 'قائمة البوابة' : 'Portal Navigation'} className="lg:col-span-3 rounded-2xl erth-glass erth-generative-surface p-3 flex flex-col justify-between">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = sidebarTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setSidebarTab(item.id)}
                  className={`w-full min-h-[42px] px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer t-press ${
                    active
                      ? 'bg-[#FF8A00]/15 text-[#D97400] dark:text-[#FF8A00] border border-[#FF8A00]/50 shadow-[inset_0_1px_0_rgba(244,247,251,0.22),0_6px_16px_-6px_rgba(255,138,0,0.3)]'
                      : 'text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/12'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#FF8A00]' : 'text-[#0877C9] dark:text-[#AFC4D8]'}`} aria-hidden="true" />
                  <span>{isAr ? item.ar : item.en}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-3 border-t border-[#0877C9]/25">
            <button
              type="button"
              onClick={() => (onSignOut ? onSignOut() : onNavigate('home'))}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8] hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors cursor-pointer t-press"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace Panel */}
        <div className="lg:col-span-9 space-y-5">
          {/* Profile Greeting Header Banner */}
          <div className="relative rounded-2xl overflow-hidden border border-[#0877C9]/35 h-36 sm:h-40 flex items-center justify-between px-6 bg-[#012041] erth-3d-frame">
            <SafeImage
              src={
                activeRole === 'member'
                  ? IMAGES.heroSunset
                  : activeRole === 'supervisor'
                    ? IMAGES.techAward
                    : IMAGES.workshopSeminar
              }
              alt={profileInfo.greeting}
              className="absolute inset-0 w-full h-full object-cover opacity-65"
            />
            <div
              className={`absolute inset-0 ${
                isAr
                  ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/78 to-transparent'
                  : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/78 to-transparent'
              }`}
            />
            <div
              className="pointer-events-none absolute -top-12 end-8 w-48 h-48 rounded-full opacity-40 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgba(255,138,0,0.22), transparent 70%)' }}
            />

            <div className="relative z-10 flex items-center gap-4 sm:gap-5">
              <div className="relative shrink-0">
                {activeRole === 'member' && matchedMember?.avatarDataUrl ? (
                  <img
                    src={matchedMember.avatarDataUrl}
                    alt={profileInfo.greeting}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-[#FF8A00]/90 shadow-xl"
                  />
                ) : (
                  <AvatarIllustration
                    name={profileInfo.greeting}
                    gender={profileInfo.gender}
                    variant={profileInfo.variant}
                    size="lg"
                  />
                )}

                {activeRole === 'member' && (
                  <>
                    <input
                      ref={avatarInputRef}
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={handleAvatarUpload}
                      className="sr-only"
                      aria-label={isAr ? 'رفع صورة شخصية' : 'Upload profile photo'}
                    />
                    <button
                      type="button"
                      onClick={() => avatarInputRef.current?.click()}
                      aria-label={isAr ? 'تغيير الصورة الشخصية' : 'Change profile photo'}
                      title={isAr ? 'تغيير الصورة الشخصية' : 'Change profile photo'}
                      className="absolute -bottom-1 -end-1 w-9 h-9 rounded-full bg-[#012B54] hover:bg-[#FF8A00] text-[#F4F7FB] border-2 border-[#F4F7FB]/85 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    >
                      <Camera className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#F4F7FB] drop-shadow-sm">
                    {profileInfo.greeting}
                  </h2>
                  {activeRole === 'member' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FF8A00]/20 border border-[#FF8A00]/65 text-[#FF8A00] text-xs font-bold">
                      <User className="w-3 h-3" aria-hidden="true" />
                      <span>{isAr ? 'عضو' : 'Member'}</span>
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#AFC4D8] mt-1">
                  {profileInfo.roleSubtitle}
                </p>
              </div>
            </div>

            {activeRole === 'member' && (
              <button
                type="button"
                onClick={openEditProfileModal}
                className="relative z-10 hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#012B54]/75 hover:bg-[#FF8A00] border border-[#0877C9]/45 hover:border-[#FF8A00] text-[#F4F7FB] text-xs font-bold backdrop-blur-md transition-colors cursor-pointer t-press"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                <span>{isAr ? 'تعديل البيانات' : 'Edit Profile'}</span>
              </button>
            )}
          </div>

          <div key={`${activeRole}-${sidebarTab}`} className="space-y-5 t-view-enter">
          {/* VIEW 1: INTERACTIVE MEMBER BENTO DASHBOARD */}
          {sidebarTab === 'overview' && activeRole === 'member' && (
            <div className="space-y-5">
              {/* Row 1: Stats Rings + Personal Info + Digital Membership Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Member Statistics */}
                <div className="lg:col-span-4 rounded-2xl erth-glass erth-3d-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'إحصائيات العضو' : 'Member Stats'}
                      </h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 py-2">
                    <CircularRing
                      value={requests.length + enrolledActivities.length}
                      max={Math.max(requests.length + enrolledActivities.length + 3, 10)}
                      displayText={String(requests.length + enrolledActivities.length)}
                      label={isAr ? 'المشاركات' : 'Contributions'}
                    />
                    <CircularRing
                      value={registeredEventIds.length}
                      max={Math.max(registeredEventIds.length + 2, 5)}
                      displayText={String(registeredEventIds.length)}
                      label={isAr ? 'الفعاليات' : 'Events'}
                    />
                    <CircularRing
                      value={enrolledActivities.length}
                      max={Math.max(activities.length, 6)}
                      displayText={String(enrolledActivities.length)}
                      label={isAr ? 'الأنشطة المنضم إليها' : 'Enrolled'}
                    />
                  </div>
                </div>

                {/* Personal Information Card */}
                <div className="lg:col-span-4 rounded-2xl erth-glass erth-3d-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'معلوماتي الشخصية' : 'Personal Information'}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-3 py-1 border-b border-[#0877C9]/20">
                      <span className="inline-flex items-center gap-1.5 text-[#3E5C7A] dark:text-[#AFC4D8] shrink-0">
                        <User className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        {isAr ? 'الاسم الكامل' : 'Full Name'}
                      </span>
                      <span className="font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                        {memberDisplayName}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1 border-b border-[#0877C9]/20">
                      <span className="inline-flex items-center gap-1.5 text-[#3E5C7A] dark:text-[#AFC4D8] shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        {isAr ? 'العمر' : 'Age'}
                      </span>
                      <span className="font-bold text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                        {memberAge}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1 border-b border-[#0877C9]/20">
                      <span className="inline-flex items-center gap-1.5 text-[#3E5C7A] dark:text-[#AFC4D8] shrink-0">
                        <Phone className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        {isAr ? 'رقم الهاتف' : 'Phone'}
                      </span>
                      <span dir="ltr" className="font-bold text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                        {memberPhone}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1 border-b border-[#0877C9]/20">
                      <span className="inline-flex items-center gap-1.5 text-[#3E5C7A] dark:text-[#AFC4D8] shrink-0">
                        <Mail className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        {isAr ? 'البريد الإلكتروني' : 'Email'}
                      </span>
                      <span className="font-bold text-[#012041] dark:text-[#F4F7FB] truncate font-mono text-[11px]">
                        {memberEmail}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-1">
                      <span className="inline-flex items-center gap-1.5 text-[#3E5C7A] dark:text-[#AFC4D8] shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-[#FF8A00]" aria-hidden="true" />
                        {isAr ? 'المدينة / الموقع' : 'City / Location'}
                      </span>
                      <span className="font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                        {memberCity}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={openEditProfileModal}
                    className="mt-4 w-full min-h-[38px] rounded-xl border border-[#FF8A00]/65 bg-[#FF8A00]/12 hover:bg-[#FF8A00] text-[#D97400] dark:text-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer t-press"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تعديل البيانات' : 'Edit Profile'}</span>
                  </button>
                </div>

                {/* Digital Membership Card with QR & Download */}
                <div className="lg:col-span-4 rounded-2xl erth-glass erth-generative-surface erth-3d-card p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold text-[#3E5C7A] dark:text-[#AFC4D8] block">
                        {isAr ? 'بطاقة العضوية' : 'Membership Card'}
                      </span>
                      <h3 className="font-display font-extrabold text-sm text-[#012041] dark:text-[#F4F7FB] mt-0.5">
                        {isAr ? 'نادي إرث | Erth Club' : 'Erth Youth Club'}
                      </h3>
                      <span className="inline-block text-xs font-bold text-[#D97400] dark:text-[#FF8A00] mt-0.5">
                        {isAr ? 'عضو' : 'Member'}
                      </span>
                    </div>
                    <ErthLogo size="sm" />
                  </div>

                  <div className="my-3 flex items-center justify-between gap-3 rounded-xl erth-glass-subtle p-3">
                    <div className="space-y-1.5 text-[11px]">
                      <div>
                        <span className="text-[#3E5C7A] dark:text-[#AFC4D8] block">
                          {isAr ? 'رقم العضوية' : 'Member ID'}
                        </span>
                        <span className="font-mono font-bold text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                          {memberIdCode}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#3E5C7A] dark:text-[#AFC4D8] block">
                          {isAr ? 'تاريخ الانضمام' : 'Join Date'}
                        </span>
                        <span className="font-bold text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                          {memberJoinedDate}
                        </span>
                      </div>
                    </div>

                    <div className="bg-[#FFFFFF] p-1.5 rounded-lg border border-[#0877C9]/30 shadow-sm shrink-0">
                      <MemberQrSvg className="w-16 h-16" />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadMembershipCard}
                    className="w-full min-h-[38px] rounded-xl border border-[#FF8A00]/65 bg-[#FF8A00]/12 hover:bg-[#FF8A00] text-[#D97400] dark:text-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer t-press"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تحميل البطاقة' : 'Download Card'}</span>
                  </button>
                </div>
              </div>

              {/* Row 2: Member Announcements + Request Status + Enrolled Activities */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Announcements */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'الإعلانات والأخبار الخاصة بالأعضاء' : 'Member Announcements'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 t-learn"
                    >
                      <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                      {isAr ? <ArrowLeft className="w-3 h-3 t-learn-arrow" /> : <ArrowRight className="w-3 h-3 t-learn-arrow" />}
                    </button>
                  </div>

                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#0877C9]/35 flex flex-col items-center justify-center text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8] gap-2.5 px-3">
                      <p>{isAr ? 'لا توجد إعلانات منشورة حالياً.' : 'No announcements published yet.'}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="px-3.5 py-1.5 rounded-lg border border-[#0877C9]/40 text-[#012041] dark:text-[#F4F7FB] font-bold hover:border-[#FF8A00] transition-colors cursor-pointer"
                      >
                        {isAr ? 'صفحة الأخبار' : 'News Page'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {news.slice(0, 4).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onNavigate('news')}
                          className="w-full flex items-center gap-3 text-start hover:bg-[#0877C9]/10 p-1.5 rounded-xl transition-colors cursor-pointer"
                        >
                          <SafeImage
                            src={item.image}
                            alt={isAr ? item.title.ar : item.title.en}
                            className="w-12 h-11 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </p>
                            <p className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5 tabular-nums">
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
                    <div className="flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'حالة طلبات التسجيل' : 'Enrollment Status'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 t-learn"
                    >
                      <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                      {isAr ? <ArrowLeft className="w-3 h-3 t-learn-arrow" /> : <ArrowRight className="w-3 h-3 t-learn-arrow" />}
                    </button>
                  </div>

                  {requests.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#0877C9]/35 flex flex-col items-center justify-center text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8] gap-2.5 px-3">
                      <p>{isAr ? 'لا توجد طلبات تسجيل مسجلة حالياً.' : 'No enrollment requests submitted yet.'}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('activities')}
                        className="px-3.5 py-1.5 rounded-lg erth-btn-vibrant text-[11px] font-bold cursor-pointer"
                      >
                        {isAr ? 'سجّل في نشاط' : 'Join an Activity'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {requests.slice(0, 3).map((req) => (
                        <button
                          key={req.id}
                          type="button"
                          onClick={() => setSidebarTab('requests')}
                          className="w-full text-start rounded-xl erth-glass-subtle px-3.5 py-2.5 flex items-center justify-between gap-2 hover:border-[#FF8A00]/60 transition-colors cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                              {isAr ? req.activityTitle.ar : req.activityTitle.en}
                            </div>
                            <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                              {req.date}
                            </div>
                          </div>
                          {renderStatusBadge(req.status)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Enrolled Activities */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'الأنشطة التي سجلت فيها' : 'Registered Activities'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('activities')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 t-learn"
                    >
                      <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                      {isAr ? <ArrowLeft className="w-3 h-3 t-learn-arrow" /> : <ArrowRight className="w-3 h-3 t-learn-arrow" />}
                    </button>
                  </div>

                  {enrolledActivities.length === 0 ? (
                    <div className="flex-1 py-6 rounded-xl border border-dashed border-[#0877C9]/35 flex flex-col items-center justify-center text-center gap-2.5 px-3">
                      <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                        {isAr ? 'لم تسجل في أي نشاط بعد.' : 'You have not enrolled in any activities yet.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('activities')}
                        className="px-4 py-1.5 rounded-lg erth-btn-vibrant text-[11px] font-bold cursor-pointer"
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
                          onClick={() => setSidebarTab('activities')}
                          className="rounded-xl overflow-hidden erth-glass-subtle erth-3d-card text-start hover:border-[#FF8A00] cursor-pointer"
                        >
                          <SafeImage
                            src={act.image}
                            alt={isAr ? act.title.ar : act.title.en}
                            className="w-full h-16 object-cover"
                          />
                          <div className="p-2">
                            <div className="text-[11px] font-bold text-[#012041] dark:text-[#F4F7FB] line-clamp-1">
                              {isAr ? act.title.ar : act.title.en}
                            </div>
                            <div className="inline-flex items-center gap-1 text-[10px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                              <Calendar className="w-2.5 h-2.5 text-[#FF8A00]" aria-hidden="true" />
                              <span>{act.dateRange.split(' - ')[0]}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 3: Account Settings Quick Card + Latest Member Notices + "Together We Make a Difference" Banner */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Account Settings Card */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'إعدادات الحساب' : 'Account Settings'}
                      </h3>
                    </div>
                    <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] leading-relaxed">
                      {isAr
                        ? 'قم بتعديل بياناتك الشخصية أو تغيير كلمة المرور وإدارة تفضيلات حسابك.'
                        : 'Update your personal profile details or change your account password.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={openEditProfileModal}
                      className="flex-1 min-h-[38px] rounded-xl border border-[#FF8A00]/65 bg-[#FF8A00]/12 hover:bg-[#FF8A00] text-[#D97400] dark:text-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer t-press"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isAr ? 'تعديل البيانات' : 'Edit Profile'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('settings')}
                      aria-label={isAr ? 'كلمة المرور' : 'Password'}
                      title={isAr ? 'كلمة المرور' : 'Password'}
                      className="min-h-[38px] px-3 rounded-xl erth-glass-subtle hover:border-[#FF8A00] text-[#012041] dark:text-[#F4F7FB] text-xs font-bold inline-flex items-center justify-center cursor-pointer t-press"
                    >
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Latest Member Notices */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                      <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                        {isAr ? 'آخر الإعلانات الموجهة للأعضاء' : 'Latest Member Notices'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 t-learn"
                    >
                      <span>{isAr ? 'عرض الكل' : 'View All'}</span>
                      {isAr ? <ArrowLeft className="w-3 h-3 t-learn-arrow" /> : <ArrowRight className="w-3 h-3 t-learn-arrow" />}
                    </button>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    {(news.length > 0
                      ? news.slice(0, 3).map((item) => ({
                          id: item.id,
                          title: isAr ? item.title.ar : item.title.en,
                          date: isAr ? item.date.ar : item.date.en,
                          target: 'news' as PageId,
                        }))
                      : activities.slice(0, 3).map((act) => ({
                          id: act.id,
                          title: isAr ? act.title.ar : act.title.en,
                          date: act.dateRange.split(' - ')[0],
                          target: 'activities' as PageId,
                        }))
                    ).map((notice) => (
                      <button
                        key={notice.id}
                        type="button"
                        onClick={() => onNavigate(notice.target)}
                        className="w-full text-start flex items-center justify-between gap-2 p-2 rounded-xl erth-glass-subtle hover:border-[#FF8A00]/60 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                            {notice.title}
                          </div>
                          <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                            {notice.date}
                          </div>
                        </div>
                        <FileText className="w-4 h-4 text-[#FF8A00] shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Together We Make a Difference Banner */}
                <button
                  type="button"
                  onClick={() => onNavigate('activities')}
                  className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-[#0877C9]/35 min-h-[168px] p-5 flex items-center justify-between text-start erth-3d-frame group cursor-pointer"
                >
                  <SafeImage
                    src={IMAGES.heroSunset}
                    alt={isAr ? 'معاً نصنع فرقاً' : 'Together We Make a Difference'}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isAr
                        ? 'bg-gradient-to-l from-[#012041]/96 via-[#012B54]/80 to-[#012041]/38'
                        : 'bg-gradient-to-r from-[#012041]/96 via-[#012B54]/80 to-[#012041]/38'
                    }`}
                  />
                  <div className="relative z-10 flex items-center gap-3.5">
                    <ErthLogo size="md" />
                    <div>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#FF8A00] drop-shadow-sm">
                        {isAr ? 'معاً.. نصنع فرقاً' : 'Together.. We Make a Difference'}
                      </h3>
                      <p className="text-xs text-[#F4F7FB]/90 mt-1">
                        {isAr
                          ? 'كن جزءاً من رحلة الإبداع والتغيير'
                          : 'Be part of creativity and lasting impact'}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* VIEW 2: SUPERVISOR OVERVIEW */}
          {sidebarTab === 'overview' && activeRole === 'supervisor' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'الأنشطة النشطة' : 'Active Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {activeActivitiesCount}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0877C9]/12 dark:bg-[#012041]/60 border border-[#0877C9]/35 text-[#0877C9] flex items-center justify-center erth-3d-icon">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'المشاركون' : 'Participants'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {totalParticipants}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'إدارة الأنشطة الجديدة' : 'New Activity Drafts'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuickModal('activity')}
                    className="px-3 py-1.5 rounded-lg erth-btn-vibrant text-xs font-bold cursor-pointer t-press"
                  >
                    {isAr ? 'إضافة +' : 'Add +'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Quick Stats Rings */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'إحصائيات سريعة' : 'Quick Stats'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('participants')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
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
                    <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'آخر الإعلانات والتقارير' : 'Recent Activity Reports'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#0877C9]/35 flex items-center justify-center text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8] px-3">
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
                            <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </div>
                            <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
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
                    <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'الأنشطة الحالية' : 'Current Activities'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('activities')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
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
                          <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] line-clamp-1">
                            {isAr ? act.title.ar : act.title.en}
                          </div>
                          <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                            {act.dateRange}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSidebarTab('activities')}
                          className="px-3 py-1.5 rounded-lg border border-[#0877C9] text-[#0877C9] dark:text-[#AFC4D8] hover:bg-[#0877C9] hover:text-[#F4F7FB] text-xs font-bold transition-colors cursor-pointer shrink-0"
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
                    <div className="w-10 h-10 rounded-lg bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'إجمالي الأعضاء' : 'Total Members'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {members.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0877C9]/12 dark:bg-[#012041]/60 border border-[#0877C9]/35 text-[#0877C9] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'الأنشطة الكلية' : 'Total Activities'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {activities.length}
                  </span>
                </div>

                <div className="rounded-xl erth-glass erth-3d-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'الأخبار والإعلانات' : 'News & Posts'}
                    </span>
                  </div>
                  <span className="font-display font-extrabold text-2xl text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                    {news.length}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Site Analytics */}
                <div className="lg:col-span-4 rounded-2xl erth-glass p-5">
                  <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] mb-5">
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
                    <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'أحدث الأخبار' : 'Latest News'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('news')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {news.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#0877C9]/35 flex items-center justify-center text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8] px-3">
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
                            <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] line-clamp-1">
                              {isAr ? item.title.ar : item.title.en}
                            </div>
                            <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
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
                    <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'الطلبات الأخيرة' : 'Recent Requests'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('requests')}
                      className="text-xs font-semibold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer"
                    >
                      {isAr ? 'عرض الكل +' : 'View All +'}
                    </button>
                  </div>
                  {requests.length === 0 ? (
                    <div className="flex-1 py-8 rounded-xl border border-dashed border-[#0877C9]/35 flex items-center justify-center text-center text-xs text-[#3E5C7A] dark:text-[#AFC4D8] px-3">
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
                              <div className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB] truncate">
                                {isAr ? req.applicantName.ar : req.applicantName.en}
                              </div>
                              <div className="text-[11px] text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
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
                <h3 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] mb-4">
                  {isAr ? 'إدارة سريعة' : 'Quick Management'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    type="button"
                    onClick={() => openQuickModal('news')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer t-press"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'نشر خبر / إعلان' : 'Publish News'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickModal('activity')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer t-press"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'إضافة نشاط جديد' : 'Add Activity'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickModal('member')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer t-press"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <UserPlus className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'إضافة عضو جديد' : 'Add Member'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSidebarTab('requests')}
                    className="rounded-xl erth-glass-subtle erth-3d-card hover:border-[#FF8A00] p-4 flex flex-col items-center gap-2.5 text-center cursor-pointer t-press"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF8A00]/15 dark:bg-[#012041]/60 border border-[#FF8A00]/40 dark:border-[#0877C9]/40 text-[#FF8A00] flex items-center justify-center erth-3d-icon">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'مراجعة الطلبات' : 'Review Requests'}
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* SUB-VIEWS FOR SIDEBAR NAVIGATION */}
          {sidebarTab === 'profile' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0877C9]/25">
                <div className="flex items-center gap-4">
                  <ErthLogo size="md" />
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'معلوماتي الشخصية وبطاقة العضوية' : 'Personal Profile & Digital Card'}
                    </h3>
                    <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                      {isAr ? `رقم العضوية: ${memberIdCode} · انضم في: ${memberJoinedDate}` : `Member ID: ${memberIdCode} · Joined: ${memberJoinedDate}`}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={openEditProfileModal}
                    className="px-4 py-2 rounded-xl border border-[#FF8A00]/65 bg-[#FF8A00]/12 hover:bg-[#FF8A00] text-[#D97400] dark:text-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer t-press"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تعديل البيانات' : 'Edit Profile'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMembershipCard}
                    className="px-4 py-2 rounded-xl erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer t-press"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تحميل البطاقة' : 'Download Card'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'الاسم الكامل' : 'Full Name'}
                    </div>
                    <div className="font-bold mt-1 text-[#012041] dark:text-[#F4F7FB]">
                      {memberDisplayName}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'اللجنة' : 'Committee'}
                    </div>
                    <div className="font-bold mt-1 text-[#0877C9] dark:text-[#FF8A00]">
                      {memberCommittee}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'العمر' : 'Age'}
                    </div>
                    <div className="font-bold mt-1 text-[#012041] dark:text-[#F4F7FB] tabular-nums">
                      {memberAge}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'رقم الهاتف' : 'Phone'}
                    </div>
                    <div dir="ltr" className="font-bold mt-1 text-[#012041] dark:text-[#F4F7FB] tabular-nums text-start">
                      {memberPhone}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'البريد الإلكتروني' : 'Email'}
                    </div>
                    <div className="font-bold mt-1 text-[#012041] dark:text-[#F4F7FB] font-mono text-xs truncate">
                      {memberEmail}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl erth-glass-subtle">
                    <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                      {isAr ? 'المدينة / الموقع' : 'City / Location'}
                    </div>
                    <div className="font-bold mt-1 text-[#012041] dark:text-[#F4F7FB]">
                      {memberCity}
                    </div>
                  </div>
                </div>

                {/* Live Card Preview */}
                <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#012041] via-[#012B54] to-[#0877C9] border border-[#0877C9]/45 p-5 text-[#F4F7FB] flex flex-col justify-between shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <ErthLogo size="sm" />
                      <div>
                        <div className="text-xs font-extrabold text-[#FF8A00]">
                          {isAr ? 'نادي إرث | ERTH CLUB' : 'ERTH CLUB'}
                        </div>
                        <div className="text-[11px] text-[#AFC4D8]">
                          {isAr ? 'بطاقة عضو معتمدة' : 'Verified Member Pass'}
                        </div>
                      </div>
                    </div>
                    <QrCode className="w-5 h-5 text-[#FF8A00]" aria-hidden="true" />
                  </div>

                  <div className="my-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-display font-extrabold text-lg text-[#F4F7FB]">{memberDisplayName}</div>
                      <div className="text-xs text-[#AFC4D8] mt-0.5">{memberCommittee}</div>
                      <div className="mt-3 text-[11px] font-mono text-[#F4F7FB]/85 tabular-nums">
                        ID: {memberIdCode}
                      </div>
                      <div className="text-[11px] text-[#AFC4D8] tabular-nums">
                        {isAr ? `تاريخ الانضمام: ${memberJoinedDate}` : `Joined: ${memberJoinedDate}`}
                      </div>
                    </div>
                    <div className="bg-[#FFFFFF] p-2 rounded-xl shadow-md shrink-0">
                      <MemberQrSvg className="w-20 h-20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {sidebarTab === 'requests' && (() => {
            const filteredRequests =
              requestFilter === 'all'
                ? requests
                : requests.filter((r) => r.status === requestFilter);
            return (
              <div className="rounded-2xl erth-glass erth-generative-surface p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                      {activeRole === 'member'
                        ? isAr
                          ? 'طلباتي للتسجيل في الأنشطة'
                          : 'My Activity Requests'
                        : isAr
                          ? 'إدارة طلبات التسجيل'
                          : 'Enrollment Requests'}
                    </h3>
                    <span className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                      {filteredRequests.length} {isAr ? 'طلبات' : 'requests'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: 'all', ar: 'الكل', en: 'All' },
                        { id: 'pending', ar: 'قيد المراجعة', en: 'Pending' },
                        { id: 'approved', ar: 'مقبول', en: 'Approved' },
                        { id: 'rejected', ar: 'مرفوض', en: 'Declined' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setRequestFilter(f.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer t-press ${
                          requestFilter === f.id
                            ? 'erth-btn-vibrant'
                            : 'erth-glass-subtle text-[#012041] dark:text-[#AFC4D8] hover:border-[#FF8A00]'
                        }`}
                      >
                        {isAr ? f.ar : f.en}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredRequests.length === 0 ? (
                  <div className="py-10 rounded-xl border border-dashed border-[#0877C9]/35 text-center text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                    {isAr
                      ? 'لا توجد طلبات تسجيل ضمن هذا التصنيف حالياً.'
                      : 'No enrollment requests in this category.'}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredRequests.map((req) => (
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
                            <div className="font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                              {activeRole === 'member'
                                ? isAr
                                  ? req.activityTitle.ar
                                  : req.activityTitle.en
                                : isAr
                                  ? req.applicantName.ar
                                  : req.applicantName.en}
                            </div>
                            <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                              {activeRole === 'member'
                                ? `${isAr ? 'بتاريخ' : 'Submitted'}: ${req.date}`
                                : `${isAr ? req.activityTitle.ar : req.activityTitle.en} · ${req.date}`}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {renderStatusBadge(req.status)}
                          {activeRole === 'member' && req.status === 'pending' && onWithdrawRequest && (
                            <button
                              type="button"
                              onClick={() => {
                                onWithdrawRequest(req.id);
                                showFeedback(isAr ? 'تم إلغاء الطلب.' : 'Request withdrawn.');
                              }}
                              className="px-3 py-1.5 rounded-lg border border-red-500/35 bg-red-500/10 hover:bg-red-500 text-red-600 dark:text-red-300 hover:text-white text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer t-press"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isAr ? 'إلغاء' : 'Cancel'}</span>
                            </button>
                          )}
                          {activeRole !== 'member' && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateRequestStatus(req.id, 'approved');
                                  showFeedback(isAr ? 'تم قبول الطلب.' : 'Request approved.');
                                }}
                                aria-label={isAr ? 'قبول الطلب' : 'Approve request'}
                                title={isAr ? 'قبول' : 'Approve'}
                                className="w-10 h-10 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center cursor-pointer t-press"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateRequestStatus(req.id, 'rejected');
                                  showFeedback(isAr ? 'تم رفض الطلب.' : 'Request declined.');
                                }}
                                aria-label={isAr ? 'رفض الطلب' : 'Decline request'}
                                title={isAr ? 'رفض' : 'Decline'}
                                className="w-10 h-10 rounded-lg bg-[#012B54] hover:bg-red-600 border border-[#0877C9]/40 text-[#F4F7FB] flex items-center justify-center cursor-pointer transition-colors t-press"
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
            );
          })()}

          {sidebarTab === 'activities' && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {activeRole === 'member'
                    ? isAr
                      ? 'أنشطتي المسجل بها'
                      : 'My Enrolled Activities'
                    : isAr
                      ? 'الأنشطة الحالية والمسندة'
                      : 'Club Activities'}
                </h3>
                {activeRole !== 'member' ? (
                  <button
                    type="button"
                    onClick={() => openQuickModal('activity')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer t-press"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة نشاط' : 'Add Activity'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('activities')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer t-press"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>{isAr ? 'تصفح الأنشطة' : 'Browse Activities'}</span>
                  </button>
                )}
              </div>

              {activeRole === 'member' ? (
                <>
                  {enrolledActivities.length === 0 ? (
                    <div className="py-8 rounded-xl border border-dashed border-[#0877C9]/35 text-center space-y-3">
                      <p className="text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                        {isAr
                          ? 'لم تسجل في أي نشاط بعد. استعرض البرامج المتاحة وسجل الآن!'
                          : 'You have not enrolled in any activities yet.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('activities')}
                        className="px-5 py-2 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer"
                      >
                        {isAr ? 'استعراض أنشطة النادي' : 'Explore Club Activities'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {enrolledActivities.map((act) => (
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
                            <div className="font-bold text-sm text-[#012041] dark:text-[#F4F7FB] truncate">
                              {isAr ? act.title.ar : act.title.en}
                            </div>
                            <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5 tabular-nums">
                              {act.dateRange}
                            </div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-300 mt-1">
                              <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                              {isAr ? 'مسجل' : 'Enrolled'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#0877C9]/25 space-y-3">
                    <h4 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                      {isAr ? 'جميع أنشطة النادي المتاحة' : 'All Club Activities'}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activities.map((act) => (
                        <div
                          key={act.id}
                          className="rounded-xl erth-glass-subtle p-4 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <SafeImage
                              src={act.image}
                              alt={isAr ? act.title.ar : act.title.en}
                              className="w-16 h-14 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-[#012041] dark:text-[#F4F7FB] truncate">
                                {isAr ? act.title.ar : act.title.en}
                              </div>
                              <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums mt-0.5">
                                {act.dateRange}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigate('activities')}
                            className="px-3 py-1.5 rounded-lg border border-[#FF8A00]/65 text-[#D97400] dark:text-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold transition-colors shrink-0 cursor-pointer"
                          >
                            {isAr ? 'التفاصيل' : 'View'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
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
                        <div className="font-bold text-sm text-[#012041] dark:text-[#F4F7FB] truncate">
                          {isAr ? act.title.ar : act.title.en}
                        </div>
                        <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-0.5 tabular-nums">
                          {act.dateRange} · {act.participantsCount}/{act.capacity}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(sidebarTab === 'members' || sidebarTab === 'participants' || sidebarTab === 'permissions') && (
            <div className="rounded-2xl erth-glass erth-generative-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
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
                    onClick={() => openQuickModal('member')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer t-press"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>{isAr ? 'إضافة عضو' : 'Add Member'}</span>
                  </button>
                )}
              </div>

              {members.length === 0 ? (
                <div className="py-10 rounded-xl border border-dashed border-[#0877C9]/35 text-center text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
                  {isAr
                    ? 'لا يوجد أعضاء مسجلون حالياً.'
                    : 'No registered members yet.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-start">
                    <thead>
                      <tr className="border-b border-[#0877C9]/25 text-xs text-[#3E5C7A] dark:text-[#AFC4D8]">
                        <th className="py-2.5 px-3 text-start">{isAr ? 'الاسم' : 'Name'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'اللجنة' : 'Committee'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'الدور' : 'Role'}</th>
                        <th className="py-2.5 px-3 text-start">{isAr ? 'تاريخ الانضمام' : 'Joined'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0877C9]/20">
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
                              <div className="font-bold text-[#012041] dark:text-[#F4F7FB]">
                                {isAr ? m.name.ar : m.name.en}
                              </div>
                              <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] font-mono">{m.email}</div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-[#3E5C7A] dark:text-[#AFC4D8]">
                            {isAr ? m.committee.ar : m.committee.en}
                          </td>
                          <td className="py-3 px-3 font-semibold text-[#D97400] dark:text-[#FF8A00]">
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
                          <td className="py-3 px-3 text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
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
                <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                  {isAr ? 'الإعلانات والأخبار' : 'News & Announcements'}
                </h3>
                {activeRole !== 'member' && (
                  <button
                    type="button"
                    onClick={() => openQuickModal('news')}
                    className="px-4 py-2 rounded-lg erth-btn-vibrant text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer t-press"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{isAr ? 'نشر خبر جديد' : 'Publish News'}</span>
                  </button>
                )}
              </div>
              {news.length === 0 ? (
                <div className="py-10 rounded-xl border border-dashed border-[#0877C9]/35 text-center text-sm text-[#3E5C7A] dark:text-[#AFC4D8]">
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
                          <div className="font-bold text-sm text-[#012041] dark:text-[#F4F7FB]">
                            {isAr ? item.title.ar : item.title.en}
                          </div>
                          <div className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] tabular-nums">
                            {isAr ? item.categoryLabel.ar : item.categoryLabel.en} · {isAr ? item.date.ar : item.date.en}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('news')}
                        className="text-xs font-bold text-[#0877C9] dark:text-[#FF8A00] hover:underline cursor-pointer shrink-0"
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
            <div className="rounded-2xl erth-glass erth-generative-surface p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#0877C9]/25 pb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#012041] dark:text-[#F4F7FB]">
                    {isAr ? 'إعدادات الحساب والموقع' : 'Account & Portal Settings'}
                  </h3>
                  <p className="text-xs text-[#3E5C7A] dark:text-[#AFC4D8] mt-1">
                    {isAr
                      ? 'يتم حفظ تفضيلات اللغة والمظهر وبيانات العضو تلقائياً في متصفحك.'
                      : 'Language preferences, theme mode, and profile updates are saved automatically.'}
                  </p>
                </div>
                {activeRole === 'member' && (
                  <button
                    type="button"
                    onClick={openEditProfileModal}
                    className="px-4 py-2 rounded-xl border border-[#FF8A00]/65 bg-[#FF8A00]/12 hover:bg-[#FF8A00] text-[#D97400] dark:text-[#FF8A00] hover:text-[#F4F7FB] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 t-press"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'تعديل البيانات الشخصية' : 'Edit Profile Details'}</span>
                  </button>
                )}
              </div>

              <form onSubmit={handlePasswordChange} noValidate className="max-w-lg space-y-4">
                <h4 className="font-display font-bold text-sm text-[#012041] dark:text-[#F4F7FB] flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#FF8A00]" aria-hidden="true" />
                  <span>{isAr ? 'تغيير كلمة المرور' : 'Change Password'}</span>
                </h4>

                {passwordError && (
                  <div
                    id="acc-pw-error"
                    role="alert"
                    aria-live="polite"
                    className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs font-semibold text-red-700 dark:text-red-300 t-toast-enter"
                  >
                    {passwordError}
                  </div>
                )}

                <div>
                  <label htmlFor="acc-set-curr-pw" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                    {isAr ? 'كلمة المرور الحالية' : 'Current Password'}
                  </label>
                  <input
                    id="acc-set-curr-pw"
                    type="password"
                    value={currentPassword}
                    aria-invalid={Boolean(passwordError && !currentPassword)}
                    aria-describedby={passwordError ? 'acc-pw-error' : undefined}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      if (passwordError) setPasswordError(null);
                    }}
                    onAnimationEnd={() => setShakePassword(false)}
                    className={`t-input w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors ${
                      shakePassword && !currentPassword ? 'is-shaking' : ''
                    }`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="acc-set-new-pw" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                      {isAr ? 'كلمة المرور الجديدة' : 'New Password'}
                    </label>
                    <input
                      id="acc-set-new-pw"
                      type="password"
                      value={newPassword}
                      aria-invalid={Boolean(passwordError && (!newPassword || newPassword.length < 6))}
                      aria-describedby={passwordError ? 'acc-pw-error' : undefined}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        if (passwordError) setPasswordError(null);
                      }}
                      className={`t-input w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors ${
                        shakePassword && (!newPassword || newPassword.length < 6) ? 'is-shaking' : ''
                      }`}
                    />
                  </div>
                  <div>
                    <label htmlFor="acc-set-conf-pw" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                      {isAr ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                    </label>
                    <input
                      id="acc-set-conf-pw"
                      type="password"
                      value={confirmPassword}
                      aria-invalid={Boolean(passwordError && (!confirmPassword || newPassword !== confirmPassword))}
                      aria-describedby={passwordError ? 'acc-pw-error' : undefined}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (passwordError) setPasswordError(null);
                      }}
                      className={`t-input w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors ${
                        shakePassword && (!confirmPassword || newPassword !== confirmPassword) ? 'is-shaking' : ''
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer t-press"
                >
                  {isAr ? 'حفظ التغييرات' : 'Save Changes'}
                </button>
              </form>
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Edit Member Profile Modal */}
      <MotionModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        ariaLabelledBy="acc-edit-profile-heading"
        maxWidthClass="max-w-lg"
        panelClassName="p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-4">
          <h3 id="acc-edit-profile-heading" className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
            {isAr ? 'تعديل البيانات الشخصية' : 'Edit Personal Details'}
          </h3>
          <button
            type="button"
            onClick={() => setEditProfileOpen(false)}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer t-press"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label htmlFor="prof-fullname" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
              {isAr ? 'الاسم الكامل' : 'Full Name'}
            </label>
            <input
              id="prof-fullname"
              type="text"
              required
              value={editFullName}
              onChange={(e) => setEditFullName(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="prof-age" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                {isAr ? 'العمر' : 'Age'}
              </label>
              <input
                id="prof-age"
                type="text"
                value={editAge}
                onChange={(e) => setEditAge(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                {isAr ? 'رقم الهاتف' : 'Phone'}
              </label>
              <input
                id="prof-phone"
                type="tel"
                dir="ltr"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="+213 550 123 456"
                className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="prof-email" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                {isAr ? 'البريد الإلكتروني' : 'Email'}
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
              />
            </div>
            <div>
              <label htmlFor="prof-city" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                {isAr ? 'المدينة / الموقع' : 'City / Location'}
              </label>
              <input
                id="prof-city"
                type="text"
                value={editCity}
                onChange={(e) => setEditCity(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-bio" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
              {isAr ? 'نبذة / اهتمامات العضو' : 'Bio / Interests'}
            </label>
            <textarea
              id="prof-bio"
              rows={2}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              className="w-full p-3 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditProfileOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-[#0877C9]/35 text-[#012041] dark:text-[#F4F7FB] hover:border-[#FF8A00] text-xs font-semibold cursor-pointer transition-colors t-press"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer t-press"
            >
              {isAr ? 'حفظ البيانات' : 'Save Profile'}
            </button>
          </div>
        </form>
      </MotionModal>

      {/* Quick Action Modal (Publish News / Add Activity / Add Member) */}
      <MotionModal
        isOpen={Boolean(modalMode)}
        onClose={() => setModalMode(null)}
        ariaLabelledBy="acc-modal-title-heading"
        maxWidthClass="max-w-md"
        panelClassName="p-6"
      >
        {(() => {
          const displayModalMode = modalMode || cachedModalMode;
          return (
            <>
              <div className="flex items-center justify-between border-b border-[#0877C9]/25 pb-3 mb-4">
                <h3 id="acc-modal-title-heading" className="font-display font-bold text-base text-[#012041] dark:text-[#F4F7FB]">
                  {displayModalMode === 'news'
                    ? isAr
                      ? 'نشر خبر / إعلان جديد'
                      : 'Publish News / Announcement'
                    : displayModalMode === 'activity'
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
                  aria-label={isAr ? 'إغلاق' : 'Close'}
                  className="w-10 h-10 rounded-xl text-[#012041] dark:text-[#F4F7FB] hover:bg-[#0877C9]/15 flex items-center justify-center cursor-pointer t-press"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div>
                  <label htmlFor="acc-modal-title" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                    {displayModalMode === 'member'
                      ? isAr
                        ? 'اسم العضو'
                        : 'Member Name'
                      : isAr
                        ? 'العنوان'
                        : 'Title'}
                  </label>
                  <input
                    id="acc-modal-title"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                  />
                </div>

                {displayModalMode === 'activity' && (
                  <div>
                    <label htmlFor="acc-modal-cat" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                      {isAr ? 'المجال' : 'Category'}
                    </label>
                    <select
                      id="acc-modal-cat"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as ActivityCategoryId)}
                      className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                    >
                      {ACTIVITY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {isAr ? c.name.ar : c.name.en}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {displayModalMode === 'member' ? (
                  <>
                    <div>
                      <label htmlFor="acc-modal-email" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        {isAr ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <input
                        id="acc-modal-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={newMemberEmail}
                        onChange={(e) => setNewMemberEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] placeholder:text-[#3E5C7A]/60 dark:placeholder:text-[#AFC4D8]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="acc-modal-role" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                        {isAr ? 'الصلاحية' : 'Role'}
                      </label>
                      <select
                        id="acc-modal-role"
                        value={newMemberRole}
                        onChange={(e) => setNewMemberRole(e.target.value as AccountRole)}
                        className="w-full h-11 px-3.5 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 dark:[&>option]:bg-[#012B54] dark:[&>option]:text-[#F4F7FB] text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                      >
                        <option value="member">{isAr ? 'عضو' : 'Member'}</option>
                        <option value="supervisor">{isAr ? 'مشرف نشاط' : 'Supervisor'}</option>
                        <option value="admin">{isAr ? 'مدير الموقع' : 'Admin'}</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <div>
                    <label htmlFor="acc-modal-desc" className="block text-xs font-bold text-[#012041] dark:text-[#F4F7FB] mb-1.5">
                      {isAr ? 'التفاصيل' : 'Description'}
                    </label>
                    <textarea
                      id="acc-modal-desc"
                      rows={3}
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full p-3 rounded-xl border border-[#0877C9]/30 dark:border-[#0877C9]/45 bg-[#FFFFFF]/88 dark:bg-[#012041]/85 text-sm text-[#012041] dark:text-[#F4F7FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8A00]/75 focus:border-[#FF8A00] transition-colors"
                    />
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#0877C9]/35 text-[#012041] dark:text-[#F4F7FB] hover:border-[#FF8A00] text-xs font-semibold cursor-pointer transition-colors t-press"
                  >
                    {isAr ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl erth-btn-vibrant text-xs font-bold cursor-pointer t-press"
                  >
                    {isAr ? 'حفظ' : 'Save'}
                  </button>
                </div>
              </form>
            </>
          );
        })()}
      </MotionModal>
    </div>
  );
};
