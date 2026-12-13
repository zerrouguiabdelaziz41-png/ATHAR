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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (category: ActivityCategoryId) => {
    setSelectedActivityCategory(category);
    setActivityNavVersion((prev) => prev + 1);
    setCurrentPage('activities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    <div className="relative min-h-screen flex flex-col bg-[#f4f8fc] bg-gradient-to-b from-[#f4f8fc] via-[#eaf2fa] to-[#e2ecf7] text-[#08203a] dark:bg-[#03172e] dark:bg-gradient-to-br dark:from-[#021327] dark:via-[#041e3c] dark:to-[#021226] dark:text-slate-100 transition-colors overflow-x-clip">
      {/* Atmospheric ocean blue, sky & sunset orange light blooms behind frosted glass panels */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-44 right-[4%] w-[680px] h-[680px] rounded-full bg-sky-400/20 dark:bg-sky-500/18 blur-[155px]" />
        <div className="absolute top-[22%] left-[5%] w-[580px] h-[580px] rounded-full bg-blue-500/16 dark:bg-blue-600/18 blur-[160px]" />
        <div className="absolute top-[42%] -left-24 w-[460px] h-[460px] rounded-full bg-orange-400/14 dark:bg-orange-500/10 blur-[150px]" />
        <div className="absolute -bottom-40 right-[14%] w-[620px] h-[620px] rounded-full bg-sky-600/14 dark:bg-sky-400/14 blur-[155px]" />
        {/* Subtle luminous grid echoing the frosted glass backdrop */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04] dark:opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="erth-glass-grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M 64 0 L 0 0 0 64" fill="none" stroke="currentColor" strokeWidth="0.7" />
              <circle cx="0" cy="0" r="1.4" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#erth-glass-grid)" className="text-sky-900 dark:text-sky-200" />
        </svg>
      </div>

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

      <main className="relative z-10 flex-1">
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
            news={news}
            requests={requests}
            members={members}
            userEmail={userEmail}
            onUpdateRequestStatus={handleUpdateRequestStatus}
            onAddActivity={handleAddActivity}
            onPublishNews={handlePublishNews}
            onAddMember={handleAddMember}
            onSignOut={() => {
              setIsAuthenticated(false);
              setUserEmail('');
              navigateTo('home');
            }}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer language={language} onNavigate={navigateTo} />
    </div>
  );
}
