/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  CLUB_EVENTS,
  INITIAL_ACTIVITIES,
  INITIAL_MEMBERS_LIST,
  INITIAL_NEWS,
  INITIAL_REQUESTS,
} from './data/clubData';
import {
  AccountRole,
  ActivityCategoryId,
  ClubActivity,
  ClubMemberRecord,
  ContactSubmission,
  EnrollmentRequest,
  Language,
  NewsArticle,
  PageId,
  RequestStatus,
  ThemeMode,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { NewsPage } from './pages/NewsPage';
import { EventsPage } from './pages/EventsPage';
import { MembershipPage } from './pages/MembershipPage';
import { ContactPage } from './pages/ContactPage';
import { AccountPage } from './pages/AccountPage';
import { scrollToTopSmooth } from './utils/motion';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [language, setLanguage] = useState<Language>(() =>
    loadStored<Language>('erth_lang', 'ar')
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    loadStored<ThemeMode>('erth_theme', 'dark')
  );
  const [activeRole, setActiveRole] = useState<AccountRole>('member');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');

  const [selectedActivityCategory, setSelectedActivityCategory] = useState<
    ActivityCategoryId | 'all'
  >('all');
  const [activityNavVersion, setActivityNavVersion] = useState(0);
  const [selectedNewsId, setSelectedNewsId] = useState<string>(INITIAL_NEWS[0]?.id ?? '');

  const [activities, setActivities] = useState<ClubActivity[]>(() =>
    loadStored<ClubActivity[]>('erth_activities_v4', INITIAL_ACTIVITIES)
  );
  const [news, setNews] = useState<NewsArticle[]>(() =>
    loadStored<NewsArticle[]>('erth_news_v2', INITIAL_NEWS)
  );
  const [requests, setRequests] = useState<EnrollmentRequest[]>(() =>
    loadStored<EnrollmentRequest[]>('erth_requests_v2', INITIAL_REQUESTS)
  );
  const [members, setMembers] = useState<ClubMemberRecord[]>(() =>
    loadStored<ClubMemberRecord[]>('erth_members_v2', INITIAL_MEMBERS_LIST)
  );
  const [enrolledActivityIds, setEnrolledActivityIds] = useState<string[]>(() =>
    loadStored<string[]>('erth_enrolled_activities_v2', [])
  );
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(() =>
    loadStored<string[]>('erth_registered_events_v2', [])
  );
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>(() =>
    loadStored<ContactSubmission[]>('erth_contacts_v2', [])
  );

  // Sync document dir, lang, and Tailwind dark class
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('erth_lang', JSON.stringify(language));
      window.localStorage.setItem('erth_theme', JSON.stringify(theme));
    } catch {
      // Ignore storage quota issues
    }
  }, [language, theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem('erth_activities_v4', JSON.stringify(activities));
      window.localStorage.setItem('erth_news_v2', JSON.stringify(news));
      window.localStorage.setItem('erth_requests_v2', JSON.stringify(requests));
      window.localStorage.setItem('erth_members_v2', JSON.stringify(members));
      window.localStorage.setItem(
        'erth_enrolled_activities_v2',
        JSON.stringify(enrolledActivityIds)
      );
      window.localStorage.setItem(
        'erth_registered_events_v2',
        JSON.stringify(registeredEventIds)
      );
      window.localStorage.setItem('erth_contacts_v2', JSON.stringify(contactSubmissions));
    } catch {
      // Ignore storage quota issues
    }
  }, [
    activities,
    news,
    requests,
    members,
    enrolledActivityIds,
    registeredEventIds,
    contactSubmissions,
  ]);

  const navigateTo = (page: PageId) => {
    if (page === 'activities') {
      setSelectedActivityCategory('all');
      setActivityNavVersion((prev) => prev + 1);
    }
    setCurrentPage(page);
    scrollToTopSmooth();
  };

  const handleSelectCategoryFromHome = (category: ActivityCategoryId) => {
    setSelectedActivityCategory(category);
    setActivityNavVersion((prev) => prev + 1);
    setCurrentPage('activities');
    scrollToTopSmooth();
  };

  const handleOpenNewsArticle = (articleId: string) => {
    setSelectedNewsId(articleId);
    navigateTo('news');
  };

  const handleEnrollActivity = (
    act: ClubActivity,
    details?: {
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
  ) => {
    if (!enrolledActivityIds.includes(act.id)) {
      setEnrolledActivityIds((prev) => [...prev, act.id]);
      setActivities((prev) =>
        prev.map((a) =>
          a.id === act.id
            ? { ...a, participantsCount: Math.min(a.capacity, a.participantsCount + 1) }
            : a
        )
      );
    }
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '/');
    const applicant = details?.fullName?.trim() || details?.email?.trim() || userEmail.trim();
    const newReq: EnrollmentRequest = {
      id: `req-${Date.now()}`,
      applicantName: applicant
        ? { ar: applicant, en: applicant }
        : { ar: 'متقدم للتسجيل', en: 'Activity Applicant' },
      activityId: act.id,
      activityTitle: act.title,
      date: today,
      status: 'pending',
      gender: details?.gender || 'male',
      age: details?.age,
      phone: details?.phone,
      email: details?.email,
      educationStage: details?.educationStage,
      interests: details?.interests,
      avatarDataUrl: details?.avatarDataUrl,
      notes: details?.notes?.trim()
        ? { ar: details.notes.trim(), en: details.notes.trim() }
        : undefined,
    };
    setRequests((prev) => [newReq, ...prev]);
  };

  const handleRegisterEvent = (eventId: string) => {
    if (!registeredEventIds.includes(eventId)) {
      setRegisteredEventIds((prev) => [...prev, eventId]);
    }
    navigateTo('events');
  };

  const handleUpdateRequestStatus = (id: string, status: RequestStatus) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleAddActivity = (draft: Omit<ClubActivity, 'id' | 'participantsCount'>) => {
    const created: ClubActivity = {
      ...draft,
      id: `act-${Date.now()}`,
      participantsCount: 0,
    };
    setActivities((prev) => [created, ...prev]);
  };

  const handlePublishNews = (draft: Omit<NewsArticle, 'id'>) => {
    const created: NewsArticle = {
      ...draft,
      id: `news-${Date.now()}`,
    };
    setNews((prev) => [created, ...prev]);
    setSelectedNewsId(created.id);
  };

  const handleAddMember = (
    draft: Omit<ClubMemberRecord, 'id' | 'joinedDate' | 'status'>
  ) => {
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '/');
    const created: ClubMemberRecord = {
      ...draft,
      id: `mem-${Date.now()}`,
      joinedDate: today,
      status: 'active',
    };
    setMembers((prev) => [created, ...prev]);
  };

  const handleUpdateMemberProfile = (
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
  ) => {
    const cleanEmail = updates.email.trim();
    if (cleanEmail) setUserEmail(cleanEmail);

    if (memberId) {
      setMembers((prev) =>
        prev.map((m) =>
          m.id === memberId
            ? {
                ...m,
                name: { ar: updates.fullName.trim(), en: updates.fullName.trim() },
                email: cleanEmail || m.email,
                age: updates.age ?? m.age,
                phone: updates.phone ?? m.phone,
                city: updates.city ?? m.city,
                bio: updates.bio ?? m.bio,
                avatarDataUrl: updates.avatarDataUrl ?? m.avatarDataUrl,
              }
            : m
        )
      );
    } else {
      handleAddMember({
        name: { ar: updates.fullName.trim(), en: updates.fullName.trim() },
        email: cleanEmail || 'member@erth-club.org',
        role: 'member',
        committee: { ar: 'اللجنة الثقافية', en: 'Cultural Committee' },
        gender: 'male',
        age: updates.age,
        phone: updates.phone,
        city: updates.city,
        bio: updates.bio,
        avatarDataUrl: updates.avatarDataUrl,
      });
    }
  };

  const handleWithdrawRequest = (requestId: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
  };

  const handleSubmitContact = (
    submission: Omit<ContactSubmission, 'id' | 'submittedAt'>
  ) => {
    const entry: ContactSubmission = {
      ...submission,
      id: `contact-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setContactSubmissions((prev) => [entry, ...prev]);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F7FB] bg-gradient-to-b from-[#F4F7FB] via-[#EAF1F9] to-[#E1ECF8] text-[#012041] dark:bg-[#012041] dark:bg-gradient-to-br dark:from-[#012041] dark:via-[#012B54] dark:to-[#012041] dark:text-[#F4F7FB] transition-colors overflow-x-clip">
      {/* Generative atmospheric backdrop (#012041 & #012B54 deep blue + #0877C9 luminous blue + #FF8A00 orange) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="erth-generative-orb absolute -top-44 right-[2%] w-[720px] h-[720px] rounded-full bg-[#0877C9]/14 dark:bg-[#0877C9]/22 blur-[155px]" />
        <div className="erth-generative-orb absolute top-[18%] left-[4%] w-[600px] h-[600px] rounded-full bg-[#0877C9]/12 dark:bg-[#012B54]/75 blur-[160px]" style={{ animationDelay: '-6s' }} />
        <div className="erth-generative-orb absolute top-[38%] -left-24 w-[500px] h-[500px] rounded-full bg-[#FF8A00]/12 dark:bg-[#FF8A00]/12 blur-[150px]" style={{ animationDelay: '-11s' }} />
        <div className="erth-generative-orb absolute -bottom-44 right-[12%] w-[640px] h-[640px] rounded-full bg-[#0877C9]/12 dark:bg-[#0877C9]/18 blur-[155px]" style={{ animationDelay: '-3s' }} />

        {/* Generative algorithmic architectural grid & concentric wave contours */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.095]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="erth-glass-grid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="currentColor" strokeWidth="0.65" />
              <circle cx="0" cy="0" r="1.5" fill="#FF8A00" opacity="0.65" />
              <path d="M 36 0 L 72 36 L 36 72 L 0 36 Z" fill="none" stroke="currentColor" strokeWidth="0.35" opacity="0.45" />
            </pattern>
            <radialGradient id="erth-gen-glow" cx="80%" cy="18%" r="55%">
              <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.35" />
              <stop offset="45%" stopColor="#0877C9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#012041" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#erth-glass-grid)" className="text-[#012B54] dark:text-[#0877C9]" />
          <rect width="100%" height="100%" fill="url(#erth-gen-glow)" />
          <g fill="none" stroke="currentColor" className="text-[#0877C9] dark:text-[#0877C9]" opacity="0.45">
            <circle cx="86%" cy="14%" r="190" strokeWidth="0.9" strokeDasharray="6 6" />
            <circle cx="86%" cy="14%" r="290" strokeWidth="0.7" />
            <circle cx="86%" cy="14%" r="410" strokeWidth="0.5" strokeDasharray="2 8" />
            <circle cx="10%" cy="78%" r="240" strokeWidth="0.8" strokeDasharray="5 7" />
            <circle cx="10%" cy="78%" r="360" strokeWidth="0.55" />
          </g>
        </svg>
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl erth-btn-vibrant focus:font-bold focus:text-sm"
      >
        {language === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeRole={activeRole}
        onSelectRole={setActiveRole}
        isAuthenticated={isAuthenticated}
        onSignIn={(role, email) => {
          setActiveRole(role);
          if (email) setUserEmail(email);
          setIsAuthenticated(true);
        }}
        onSignOut={() => {
          setIsAuthenticated(false);
          setUserEmail('');
        }}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <div key={currentPage} className="t-view-enter">
          {currentPage === 'home' && (
            <HomePage
              language={language}
              news={news}
              events={CLUB_EVENTS}
              onNavigate={navigateTo}
              onSelectCategory={handleSelectCategoryFromHome}
              onOpenNewsArticle={handleOpenNewsArticle}
              onRegisterEvent={handleRegisterEvent}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              language={language}
              members={members}
              activitiesCount={activities.length}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'activities' && (
            <ActivitiesPage
              key={activityNavVersion}
              language={language}
              activities={activities}
              selectedCategory={selectedActivityCategory}
              onSelectCategory={setSelectedActivityCategory}
              enrolledActivityIds={enrolledActivityIds}
              onEnrollActivity={handleEnrollActivity}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'news' && (
            <NewsPage
              language={language}
              news={news}
              selectedArticleId={selectedNewsId}
              onSelectArticle={setSelectedNewsId}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'events' && (
            <EventsPage
              language={language}
              events={CLUB_EVENTS}
              registeredEventIds={registeredEventIds}
              onRegisterEvent={handleRegisterEvent}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'membership' && (
            <MembershipPage
              language={language}
              onNavigate={navigateTo}
              onJoinClub={handleAddMember}
            />
          )}

          {currentPage === 'contact' && (
            <ContactPage
              language={language}
              onNavigate={navigateTo}
              onSubmitContact={handleSubmitContact}
            />
          )}

          {currentPage === 'account' && (
            <AccountPage
              language={language}
              activeRole={activeRole}
              onSelectRole={setActiveRole}
              activities={activities}
              enrolledActivityIds={enrolledActivityIds}
              registeredEventIds={registeredEventIds}
              news={news}
              requests={requests}
              members={members}
              userEmail={userEmail}
              onUpdateRequestStatus={handleUpdateRequestStatus}
              onWithdrawRequest={handleWithdrawRequest}
              onAddActivity={handleAddActivity}
              onPublishNews={handlePublishNews}
              onAddMember={handleAddMember}
              onUpdateMemberProfile={handleUpdateMemberProfile}
              onSignOut={() => {
                setIsAuthenticated(false);
                setUserEmail('');
                navigateTo('home');
              }}
              onNavigate={navigateTo}
            />
          )}
        </div>
      </main>

      <Footer language={language} onNavigate={navigateTo} />
    </div>
  );
}
