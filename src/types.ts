export type PageId =
  | 'home'
  | 'about'
  | 'activities'
  | 'news'
  | 'events'
  | 'membership'
  | 'contact'
  | 'account';

export type AccountRole = 'member' | 'supervisor' | 'admin';

export type Language = 'ar' | 'en';

export type ThemeMode = 'dark' | 'light';

export type ActivityCategoryId =
  | 'volunteer'
  | 'art'
  | 'cultural'
  | 'sports'
  | 'tech'
  | 'environmental'
  | 'media'
  | 'social'
  | 'scouting';

export type NewsCategoryId =
  | 'all'
  | 'competitions'
  | 'gallery'
  | 'achievements'
  | 'general';

export type RequestStatus = 'approved' | 'pending' | 'rejected';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: BilingualText;
  titlePart1: BilingualText;
  titleHighlight: BilingualText;
  subtitle: BilingualText;
  image: string;
}

export interface ActivityCategory {
  id: ActivityCategoryId;
  name: BilingualText;
  description: BilingualText;
  accentColor: string;
}

export interface ClubActivity {
  id: string;
  category: ActivityCategoryId;
  title: BilingualText;
  tagline?: BilingualText;
  description: BilingualText;
  schedule: BilingualText;
  dateRange: string;
  ageGroup?: BilingualText;
  supervisor: BilingualText;
  participantsCount: number;
  capacity: number;
  image: string;
  gallery?: string[];
  iconName?:
    | 'book'
    | 'users'
    | 'message'
    | 'brain'
    | 'heart'
    | 'leaf'
    | 'camera'
    | 'compass'
    | 'palette'
    | 'trophy'
    | 'laptop'
    | 'handshake'
    | 'shield'
    | 'brush'
    | 'sparkles'
    | 'feather'
    | 'activity'
    | 'bike'
    | 'award'
    | 'code'
    | 'cpu'
    | 'recycle'
    | 'sprout'
    | 'globe'
    | 'mic'
    | 'video'
    | 'megaphone'
    | 'tent'
    | 'flag';
  location: BilingualText;
  status: 'active' | 'upcoming' | 'closed';
}

export interface ClubEvent {
  id: string;
  title: BilingualText;
  description: BilingualText;
  day: string;
  month: BilingualText;
  year: string;
  location: BilingualText;
  time: BilingualText;
  image: string;
  seatsLeft: number;
  category: BilingualText;
}

export interface NewsArticle {
  id: string;
  category: Exclude<NewsCategoryId, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  body: BilingualText[];
  quote: BilingualText;
  date: BilingualText;
  author: BilingualText;
  image: string;
  gallery: string[];
}

export interface BoardMember {
  id: string;
  name: BilingualText;
  role: BilingualText;
  gender: 'male' | 'female';
  bio: BilingualText;
}

export interface EnrollmentRequest {
  id: string;
  applicantName: BilingualText;
  activityId: string;
  activityTitle: BilingualText;
  date: string;
  status: RequestStatus;
  gender: 'male' | 'female';
  age?: string;
  phone?: string;
  email?: string;
  educationStage?: string;
  interests?: string;
  avatarDataUrl?: string;
  notes?: BilingualText;
}

export interface ClubMemberRecord {
  id: string;
  name: BilingualText;
  email: string;
  role: AccountRole;
  committee: BilingualText;
  joinedDate: string;
  status: 'active' | 'inactive';
  gender: 'male' | 'female';
  age?: string;
  phone?: string;
  city?: string;
  bio?: string;
  avatarDataUrl?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
