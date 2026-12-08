import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { useCallback, useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { ErrorBoundary } from './components/ErrorBoundary';
import { auth } from './firebase';
import { ActionScreen } from './screens/ActionScreen';
import { AuthScreens } from './screens/AuthScreens';
import { CommunityEngagementScreen } from './screens/CommunityEngagementScreen';
import { HomeDashboard } from './screens/HomeDashboard';
import { JusticeResourcesScreen } from './screens/JusticeResourcesScreen';
import { LearnScreen } from './screens/LearnScreen';
import { MyLearningScreen } from './screens/MyLearningScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { PeaceSecurityScreen } from './screens/PeaceSecurityScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { ReportInjusticeScreen } from './screens/ReportInjusticeScreen';
import { Sdg16InfoScreen } from './screens/Sdg16InfoScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { SplashScreen } from './screens/SplashScreen';
import { UserProfileScreen } from './screens/UserProfileScreen';
import {
  addBookmark,
  ensureUserProfile,
  listBookmarks,
  listMyReports,
  removeBookmark,
} from './services/firestoreService';
import type {
  Bookmark,
  BookmarkItemType,
  InjusticeReport,
  ScreenRoute,
  UserProfile,
} from './types/models';

const ONBOARDING_STORAGE_KEY = 'justice_connect_onboarded_v1';

function JusticeConnectApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [reports, setReports] = useState<InjusticeReport[]>([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [route, setRoute] = useState<ScreenRoute>({ type: 'tab', tab: 'home' });
  const [learnSearch, setLearnSearch] = useState('');
  const [editingReport, setEditingReport] = useState<InjusticeReport | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadUserWorkspace = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) {
      setProfile(null);
      setReports([]);
      setBookmarks([]);
      return;
    }
    setReportsLoading(true);
    try {
      const [ensuredProfile, myReports, myBookmarks] = await Promise.all([
        ensureUserProfile(firebaseUser),
        listMyReports(firebaseUser.uid),
        listBookmarks(firebaseUser.uid),
      ]);
      setProfile(ensuredProfile);
      setReports(myReports);
      setBookmarks(myBookmarks);
    } finally {
      setReportsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      void loadUserWorkspace(user);
    } else {
      setProfile(null);
      setReports([]);
      setBookmarks([]);
    }
  }, [authReady, user, loadUserWorkspace]);

  const handleFinishOnboarding = () => {
    try {
      window.localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures in private browsing
    }
    setHasOnboarded(true);
  };

  const handleRefreshVerification = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    setUser({ ...refreshed } as User);
    if (refreshed.emailVerified) {
      await loadUserWorkspace(refreshed);
    }
  };

  const handleToggleBookmark = async (
    id: string,
    type: BookmarkItemType,
    title: string,
  ) => {
    if (!user || !user.emailVerified) return;
    const exists = bookmarks.some((b) => b.bookmarkId === id);
    if (exists) {
      await removeBookmark(user.uid, id);
      setBookmarks((prev) => prev.filter((b) => b.bookmarkId !== id));
    } else {
      const added = await addBookmark(user.uid, id, type, title);
      setBookmarks((prev) => [added, ...prev]);
    }
  };

  const handleRemoveBookmark = async (bookmarkId: string) => {
    if (!user || !user.emailVerified) return;
    await removeBookmark(user.uid, bookmarkId);
    setBookmarks((prev) => prev.filter((b) => b.bookmarkId !== bookmarkId));
  };

  const handleReportSaved = (saved: InjusticeReport, isEdit: boolean) => {
    if (isEdit) {
      setReports((prev) => prev.map((r) => (r.reportId === saved.reportId ? saved : r)));
    } else {
      setReports((prev) => [saved, ...prev]);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setRoute({ type: 'tab', tab: 'home' });
    setEditingReport(null);
  };

  const handleNavigate = (next: ScreenRoute, initialSearch?: string) => {
    if (next.type !== 'report') {
      setEditingReport(null);
    }
    if (initialSearch !== undefined) {
      setLearnSearch(initialSearch);
    } else if (next.type === 'tab' && next.tab !== 'learn') {
      setLearnSearch('');
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  if (!hasOnboarded) {
    return <OnboardingScreen onFinish={handleFinishOnboarding} />;
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#E9F1F8] flex items-center justify-center p-6">
        <div className="text-sm font-medium text-[#00689D]">Loading Justice Connect...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreens onReplayOnboarding={() => setHasOnboarded(false)} />;
  }

  const displayName =
    profile?.displayName || user.displayName || user.email?.split('@')[0] || 'Civic Member';
  const unreadCount = (!user.emailVerified ? 1 : 0) + reports.length;

  return (
    <AppShell
      user={user}
      route={route}
      reports={reports}
      onNavigate={(next) => handleNavigate(next)}
      onRefreshVerification={handleRefreshVerification}
      onLogout={handleLogout}
      highContrast={Boolean(profile?.highContrast)}
      drawerOpen={drawerOpen}
      onOpenDrawer={() => setDrawerOpen(true)}
      onCloseDrawer={() => setDrawerOpen(false)}
      notificationsOpen={notificationsOpen}
      onOpenNotifications={() => setNotificationsOpen(true)}
      onCloseNotifications={() => setNotificationsOpen(false)}
    >
      {route.type === 'tab' && route.tab === 'home' && (
        <HomeDashboard
          profile={profile}
          fallbackName={displayName}
          photoUrl={user.photoURL}
          reports={reports}
          unreadCount={unreadCount}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={handleNavigate}
        />
      )}

      {route.type === 'tab' && route.tab === 'learn' && (
        <LearnScreen
          profile={profile}
          fallbackName={displayName}
          photoUrl={user.photoURL}
          unreadCount={unreadCount}
          initialSearch={learnSearch}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={(next) => handleNavigate(next)}
        />
      )}

      {route.type === 'tab' && route.tab === 'action' && (
        <ActionScreen
          unreadCount={unreadCount}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={(next) => handleNavigate(next)}
        />
      )}

      {route.type === 'tab' && route.tab === 'profile' && (
        <ProfileScreen
          email={user.email || ''}
          emailVerified={user.emailVerified}
          photoUrl={user.photoURL}
          profile={profile}
          fallbackName={displayName}
          reports={reports}
          bookmarks={bookmarks}
          unreadCount={unreadCount}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={(next) => handleNavigate(next)}
          onLogout={handleLogout}
        />
      )}

      {route.type === 'sdg16' && (
        <Sdg16InfoScreen
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={(next) => handleNavigate(next)}
          emailVerified={user.emailVerified}
        />
      )}

      {route.type === 'peace' && (
        <PeaceSecurityScreen
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={(next) => handleNavigate(next)}
          emailVerified={user.emailVerified}
        />
      )}

      {route.type === 'justice' && (
        <JusticeResourcesScreen
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={(next) => handleNavigate(next)}
          emailVerified={user.emailVerified}
        />
      )}

      {route.type === 'report' && (
        <ReportInjusticeScreen
          uid={user.uid}
          emailVerified={user.emailVerified}
          profile={profile}
          editingReport={editingReport}
          onClearEditing={() => setEditingReport(null)}
          onReportSaved={handleReportSaved}
          onNavigate={(next) => handleNavigate(next)}
        />
      )}

      {route.type === 'community' && (
        <CommunityEngagementScreen
          uid={user.uid}
          displayName={displayName}
          emailVerified={user.emailVerified}
        />
      )}

      {route.type === 'account' && (
        <UserProfileScreen
          uid={user.uid}
          email={user.email || ''}
          emailVerified={user.emailVerified}
          profile={profile}
          reports={reports}
          reportsLoading={reportsLoading}
          onProfileUpdated={(updates) =>
            setProfile((prev) => (prev ? { ...prev, ...updates } : prev))
          }
          onEditReport={(rep) => {
            setEditingReport(rep);
            handleNavigate({ type: 'report' });
          }}
          onReportDeleted={(id) =>
            setReports((prev) => prev.filter((r) => r.reportId !== id))
          }
          onNavigate={(next) => handleNavigate(next)}
        />
      )}

      {route.type === 'learning' && (
        <MyLearningScreen
          bookmarks={bookmarks}
          reports={reports}
          onRemoveBookmark={handleRemoveBookmark}
          onNavigate={(next) => handleNavigate(next)}
        />
      )}

      {route.type === 'settings' && (
        <SettingsScreen
          uid={user.uid}
          email={user.email || ''}
          emailVerified={user.emailVerified}
          profile={profile}
          onProfileUpdated={(updates) =>
            setProfile((prev) => (prev ? { ...prev, ...updates } : prev))
          }
          onNavigate={(next) => handleNavigate(next)}
          onLogout={handleLogout}
        />
      )}
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <JusticeConnectApp />
    </ErrorBoundary>
  );
}
