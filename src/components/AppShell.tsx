import type { User } from 'firebase/auth';
import { sendEmailVerification } from 'firebase/auth';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  FileWarning,
  Globe2,
  HeartHandshake,
  Home,
  LogOut,
  MailCheck,
  Menu,
  RefreshCw,
  Scale,
  Settings,
  Shield,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import type { InjusticeReport, MainTab, ScreenRoute } from '../types/models';
import { BrandEmblem } from './BrandEmblem';

interface AppShellProps {
  user: User;
  route: ScreenRoute;
  reports: InjusticeReport[];
  onNavigate: (route: ScreenRoute) => void;
  onRefreshVerification: () => Promise<void>;
  onLogout: () => Promise<void>;
  highContrast: boolean;
  drawerOpen: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  notificationsOpen: boolean;
  onOpenNotifications: () => void;
  onCloseNotifications: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { tab: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { tab: 'home', label: 'Home', icon: Home },
  { tab: 'learn', label: 'Learn', icon: BookOpen },
  { tab: 'action', label: 'Action', icon: HeartHandshake },
  { tab: 'profile', label: 'Profile', icon: UserIcon },
];

function getSubScreenTitle(route: ScreenRoute): string {
  switch (route.type) {
    case 'sdg16':
      return 'SDG 16 Information';
    case 'peace':
      return 'Peace & Security';
    case 'justice':
      return 'Justice Resources';
    case 'report':
      return 'Report Injustice';
    case 'community':
      return 'Community Action';
    case 'account':
      return 'My Account & Reports';
    case 'learning':
      return 'My Learning & Bookmarks';
    case 'settings':
      return 'Settings';
    default:
      return 'Justice Connect';
  }
}

export function AppShell({
  user,
  route,
  reports,
  onNavigate,
  onRefreshVerification,
  onLogout,
  highContrast,
  drawerOpen,
  onOpenDrawer,
  onCloseDrawer,
  notificationsOpen,
  onOpenNotifications,
  onCloseNotifications,
  children,
}: AppShellProps) {
  const [resending, setResending] = useState(false);
  const [verifyFeedback, setVerifyFeedback] = useState('');

  const activeTab: MainTab =
    route.type === 'tab'
      ? route.tab
      : route.type === 'sdg16' || route.type === 'peace' || route.type === 'justice'
        ? 'learn'
        : route.type === 'report' || route.type === 'community'
          ? 'action'
          : 'profile';

  const isSubScreen = route.type !== 'tab';
  const unreadCount = (!user.emailVerified ? 1 : 0) + reports.length;

  const handleBack = () => {
    if (route.type === 'sdg16' || route.type === 'peace' || route.type === 'justice') {
      onNavigate({ type: 'tab', tab: 'learn' });
    } else if (route.type === 'report' || route.type === 'community') {
      onNavigate({ type: 'tab', tab: 'action' });
    } else {
      onNavigate({ type: 'tab', tab: 'profile' });
    }
  };

  const handleResendVerification = async () => {
    setResending(true);
    setVerifyFeedback('');
    try {
      await sendEmailVerification(user);
      setVerifyFeedback('Verification email sent. Check your inbox and click Refresh.');
    } catch {
      setVerifyFeedback('Please wait a moment before requesting another verification link.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className={`min-h-screen w-full overflow-x-hidden bg-[#F5F8FC] text-slate-900 ${highContrast ? 'high-contrast' : ''}`}>
      {/* DESKTOP (1024px+): Left Sidebar Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-slate-200 z-30">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-100">
          <BrandEmblem size={36} />
          <span className="font-display text-base font-bold text-[#0B2D52] whitespace-nowrap">
            Justice Connect
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="Desktop navigation">
          {NAV_ITEMS.map(({ tab, label, icon: Icon }) => {
            const isActive = route.type === 'tab' && route.tab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onNavigate({ type: 'tab', tab })}
                className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E5F0FA] text-[#00689D] font-semibold'
                    : 'text-[#0B2D52] hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-slate-100 space-y-1">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'sdg16' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'sdg16' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Globe2 className="w-4 h-4 shrink-0" />
              <span>SDG 16 Information</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'peace' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'peace' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Shield className="w-4 h-4 shrink-0" />
              <span>Peace & Security</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'justice' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'justice' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Scale className="w-4 h-4 shrink-0" />
              <span>Justice Resources</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'report' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'report' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileWarning className="w-4 h-4 shrink-0" />
              <span>Report Injustice</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'community' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'community' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Community Action</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'account' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'account' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <UserIcon className="w-4 h-4 shrink-0" />
              <span>My Account & Reports</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'settings' })}
              className={`w-full min-h-[42px] px-3.5 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors whitespace-nowrap ${
                route.type === 'settings' ? 'bg-[#E5F0FA] text-[#00689D] font-semibold' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Settings</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-100 text-xs text-slate-500">
          UN SDG 16 · Peace, Justice & Strong Institutions
        </div>
      </aside>

      {/* TABLET (768px–1023px): Adaptive Top Navigation Bar */}
      <header className="hidden md:flex lg:hidden sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-5 items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          {isSubScreen ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl text-[#0B2D52] hover:bg-slate-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open menu"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl text-[#0B2D52] hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <BrandEmblem size={32} />
          <span className="font-display text-sm font-bold text-[#0B2D52] whitespace-nowrap">
            Justice Connect
          </span>
        </div>

        <nav className="flex items-center gap-1" aria-label="Tablet navigation">
          {NAV_ITEMS.map(({ tab, label, icon: Icon }) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onNavigate({ type: 'tab', tab })}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[42px] px-3.5 rounded-xl flex items-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E5F0FA] text-[#00689D]'
                    : 'text-[#0B2D52] hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0B2D52] hover:bg-slate-100"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-red-500 absolute top-3 right-3" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'settings' })}
            aria-label="Settings"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#0B2D52] hover:bg-slate-100"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* MOBILE (320px–767px): Sub-screen Sticky Header (Primary 4 tabs use their own Figma top headers on mobile) */}
      {isSubScreen && (
        <header className="md:hidden sticky top-0 z-30 h-[54px] bg-[#00689D] text-white px-3 flex items-center justify-between">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-white/15 shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="font-display text-base font-bold truncate px-2 min-w-0">
            {getSubScreenTitle(route)}
          </h1>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'settings' })}
            aria-label="Settings"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-white/15 shrink-0"
          >
            <Settings className="w-5 h-5" />
          </button>
        </header>
      )}

      {/* Main Content Area across Mobile / Tablet / Desktop */}
      <main className="lg:pl-64 pb-24 md:pb-12">
        <div
          className={`max-w-6xl mx-auto min-w-0 ${
            isSubScreen
              ? 'px-3.5 sm:px-6 lg:px-8 pt-5 sm:pt-7'
              : 'md:px-6 lg:px-8 md:pt-6'
          }`}
        >
          {!user.emailVerified && (
            <div
              className={`mb-5 ${
                !isSubScreen ? 'mx-3.5 mt-4 md:mx-0 md:mt-0' : ''
              } rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <MailCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-amber-950">
                    Verify your email to enable report submission & profile saving
                  </p>
                  <p className="text-xs text-amber-800 mt-0.5 break-words">
                    {verifyFeedback ||
                      `We sent a verification link to ${user.email}. Click the link, then refresh.`}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={resending}
                  onClick={handleResendVerification}
                  className="min-h-[40px] px-3.5 rounded-xl bg-white border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                >
                  {resending ? 'Sending...' : 'Resend Email'}
                </button>
                <button
                  type="button"
                  onClick={onRefreshVerification}
                  className="min-h-[40px] px-3.5 rounded-xl bg-amber-700 text-white text-xs font-semibold hover:bg-amber-800 inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh
                </button>
              </div>
            </div>
          )}

          {children}
        </div>
      </main>

      {/* MOBILE (320px–767px): Fixed 4-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 items-center px-1"
      >
        {NAV_ITEMS.map(({ tab, label, icon: Icon }) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onNavigate({ type: 'tab', tab })}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl transition-colors ${
                isActive ? 'text-[#00689D]' : 'text-[#0B2D52] hover:text-[#00689D]'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
              <span className={`text-[11px] mt-0.5 leading-none ${isActive ? 'font-bold' : 'font-semibold'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Slide-out Collapsible Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation menu"
          className="fixed inset-0 z-50 flex"
        >
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={onCloseDrawer} />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between p-5 z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <BrandEmblem size={34} />
                  <span className="font-display font-bold text-[#0B2D52]">Justice Connect</span>
                </div>
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="Close menu"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1">
                {[
                  { label: 'Home Dashboard', route: { type: 'tab', tab: 'home' } as ScreenRoute, icon: Home },
                  { label: 'Learn Hub', route: { type: 'tab', tab: 'learn' } as ScreenRoute, icon: BookOpen },
                  { label: 'SDG 16 Information', route: { type: 'sdg16' } as ScreenRoute, icon: Globe2 },
                  { label: 'Peace & Security', route: { type: 'peace' } as ScreenRoute, icon: Shield },
                  { label: 'Justice Resources', route: { type: 'justice' } as ScreenRoute, icon: Scale },
                  { label: 'Take Action', route: { type: 'tab', tab: 'action' } as ScreenRoute, icon: HeartHandshake },
                  { label: 'Report Injustice', route: { type: 'report' } as ScreenRoute, icon: FileWarning },
                  { label: 'Community Engagement', route: { type: 'community' } as ScreenRoute, icon: Users },
                  { label: 'My Profile', route: { type: 'tab', tab: 'profile' } as ScreenRoute, icon: UserIcon },
                  { label: 'Settings', route: { type: 'settings' } as ScreenRoute, icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onNavigate(item.route);
                        onCloseDrawer();
                      }}
                      className="w-full min-h-[42px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-[#0B2D52] hover:bg-[#E5F0FA] hover:text-[#00689D] transition-colors"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                onCloseDrawer();
                await onLogout();
              }}
              className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors mt-4"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Notifications Popover Modal */}
      {notificationsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Notifications"
          className="fixed inset-0 z-50 flex items-start justify-center md:justify-end p-4 pt-16"
        >
          <div className="fixed inset-0 bg-slate-950/35" onClick={onCloseNotifications} />
          <div className="relative w-full max-w-sm bg-white rounded-3xl border border-slate-200 p-5 shadow-xl z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 font-display font-bold text-[#0B2D52]">
                <Bell className="w-4 h-4 text-[#00689D]" />
                <span>Updates & Alerts</span>
              </div>
              <button
                type="button"
                onClick={onCloseNotifications}
                aria-label="Close notifications"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {!user.emailVerified && (
                <div className="py-2.5 text-amber-800">
                  Email verification is pending. Verify your address to unlock reporting.
                </div>
              )}
              {reports.length === 0 ? (
                <div className="py-4 text-slate-500 text-center">
                  No new case status updates. Submit a report or join a community dialogue anytime.
                </div>
              ) : (
                reports.slice(0, 4).map((rep) => (
                  <button
                    key={rep.reportId}
                    type="button"
                    onClick={() => {
                      onCloseNotifications();
                      onNavigate({ type: 'account' });
                    }}
                    className="w-full text-left py-2.5 hover:bg-slate-50 rounded-lg px-1"
                  >
                    <div className="font-semibold text-[#00689D]">{rep.status}</div>
                    <div className="text-slate-900 font-medium truncate">{rep.title}</div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
