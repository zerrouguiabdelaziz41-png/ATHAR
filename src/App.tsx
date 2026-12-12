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

  const [selectedActivityCategory, setSelectedActivityCategory] = useState<
    ActivityCategoryId | 'all'
  >('all');
  const [activityNavVersion, setActivityNavVersion] = useState(0);
  const [selectedNewsId, setSelectedNewsId] = useState<string>(INITIAL_NEWS[0].id);

  const [activities, setActivities] = useState<ClubActivity[]>(() =>
    loadStored<ClubActivity[]>('erth_activities_v2', INITIAL_ACTIVITIES)
  );
  const [news, setNews] = useState<NewsArticle[]>(() =>
    loadStored<NewsArticle[]>('erth_news', INITIAL_NEWS)
  );
  const [requests, setRequests] = useState<EnrollmentRequest[]>(() =>
    loadStored<EnrollmentRequest[]>('erth_requests', INITIAL_REQUESTS)
  );
  const [members, setMembers] = useState<ClubMemberRecord[]>(() =>
    loadStored<ClubMemberRecord[]>('erth_members', INITIAL_MEMBERS_LIST)
  );
  const [enrolledActivityIds, setEnrolledActivityIds] = useState<string[]>(() =>
    loadStored<string[]>('erth_enrolled_activities', ['act-reading'])
  );
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>(() =>
    loadStored<string[]>('erth_registered_events', [])
  );
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>(() =>
    loadStored<ContactSubmission[]>('erth_contacts', [])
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
      window.localStorage.setItem('erth_activities_v2', JSON.stringify(activities));
      window.localStorage.setItem('erth_news', JSON.stringify(news));
      window.localStorage.setItem('erth_requests', JSON.stringify(requests));
      window.localStorage.setItem('erth_members', JSON.stringify(members));
      window.localStorage.setItem(
        'erth_enrolled_activities',
        JSON.stringify(enrolledActivityIds)
      );
      window.localStorage.setItem(
        'erth_registered_events',
        JSON.stringify(registeredEventIds)
      );
      window.localStorage.setItem('erth_contacts', JSON.stringify(contactSubmissions));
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
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (category: ActivityCategoryId) => {
    setSelectedActivityCategory(category);
    setActivityNavVersion((prev) => prev + 1);
    navigateTo('activities');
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
    const applicant = details?.fullName?.trim();
    const newReq: EnrollmentRequest = {
      id: `req-${Date.now()}`,
      applicantName: applicant
        ? { ar: applicant, en: applicant }
        : { ar: 'أحمد محمد', en: 'Ahmed Mohammed' },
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
      participantsCount: 1,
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
    <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#021428] dark:bg-gradient-to-b dark:from-[#021428] dark:via-[#041d38] dark:to-[#03162b] dark:text-slate-100 transition-colors overflow-x-clip">
      {/* Atmospheric oceanic sapphire & warm amber light blooms behind elevated cards */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 right-[8%] w-[600px] h-[600px] rounded-full bg-sky-400/22 blur-[145px]" />
        <div className="absolute top-[34%] left-[10%] w-[560px] h-[560px] rounded-full bg-cyan-400/18 blur-[150px]" />
        <div className="absolute top-[42%] -left-24 w-[440px] h-[440px] rounded-full bg-[#f97316]/18 blur-[135px]" />
        <div className="absolute -bottom-36 right-[18%] w-[580px] h-[580px] rounded-full bg-sky-500/18 blur-[145px]" />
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
        onSignIn={(role) => {
          setActiveRole(role);
          setIsAuthenticated(true);
        }}
        onSignOut={() => setIsAuthenticated(false)}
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
          <AboutPage language={language} onNavigate={navigateTo} />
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
            news={news}
            requests={requests}
            members={members}
            onUpdateRequestStatus={handleUpdateRequestStatus}
            onAddActivity={handleAddActivity}
            onPublishNews={handlePublishNews}
            onAddMember={handleAddMember}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <Footer language={language} onNavigate={navigateTo} />
    </div>
  );
}
