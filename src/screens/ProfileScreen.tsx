import {
  Award,
  BarChart2,
  Bell,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Headphones,
  Info,
  LogOut,
  Mail,
  Menu,
  Settings,
  ShieldCheck,
  Target,
  Trophy,
  User as UserIcon,
} from 'lucide-react';
import { FlyingDoveEmblem } from '../components/BrandEmblem';
import type { Bookmark, InjusticeReport, ScreenRoute, UserProfile } from '../types/models';

interface ProfileScreenProps {
  email: string;
  emailVerified: boolean;
  photoUrl?: string | null;
  profile: UserProfile | null;
  fallbackName: string;
  reports: InjusticeReport[];
  bookmarks: Bookmark[];
  unreadCount: number;
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  onNavigate: (route: ScreenRoute) => void;
  onLogout: () => Promise<void>;
}

export function ProfileScreen({
  email,
  emailVerified,
  photoUrl,
  profile,
  fallbackName,
  reports,
  bookmarks,
  unreadCount,
  onOpenDrawer,
  onOpenNotifications,
  onNavigate,
  onLogout,
}: ProfileScreenProps) {
  const displayName = profile?.displayName || fallbackName || 'Civic Member';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const points = bookmarks.length * 25 + reports.length * 50 + 120;
  const progressPct = Math.min(100, 35 + bookmarks.length * 10 + reports.length * 15);

  const menuRows: {
    title: string;
    subtitle: string;
    icon: typeof UserIcon;
    onClick: () => void;
  }[] = [
    {
      title: 'My Account',
      subtitle: 'Manage your personal information & reports',
      icon: UserIcon,
      onClick: () => onNavigate({ type: 'account' }),
    },
    {
      title: 'My Learning',
      subtitle: 'View your courses and saved guides',
      icon: GraduationCap,
      onClick: () => onNavigate({ type: 'learning' }),
    },
    {
      title: 'Settings',
      subtitle: 'Customize your app experience',
      icon: Settings,
      onClick: () => onNavigate({ type: 'settings' }),
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact legal aid',
      icon: Headphones,
      onClick: () => onNavigate({ type: 'justice' }),
    },
    {
      title: 'About SDG 16',
      subtitle: 'Learn more about our mission',
      icon: Info,
      onClick: () => onNavigate({ type: 'sdg16' }),
    },
    {
      title: 'Log Out',
      subtitle: 'Sign out from account',
      icon: LogOut,
      onClick: () => void onLogout(),
    },
  ];

  return (
    <div className="space-y-4 pb-8">
      {/* Top Atmospheric Blue Header matching Figma Group_59 */}
      <section className="bg-gradient-to-br from-[#00689D] via-[#2684B8] to-[#529FC9] text-white rounded-b-[28px] md:rounded-3xl px-4 pt-4 pb-6 sm:px-7 relative overflow-hidden">
        <div className="flex items-center justify-between mb-5 relative z-10 md:hidden">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open menu"
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-white/15"
          >
            <Menu className="w-7 h-7" />
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="Notifications"
              className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-white/15"
            >
              <Bell className="w-6 h-6 fill-white text-white" />
              {unreadCount > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#00689D] absolute top-2.5 right-2.5" />
              )}
            </button>
            <div className="w-9 h-9 rounded-full border-2 border-white/80 overflow-hidden bg-white text-[#00689D] font-display text-xs font-bold flex items-center justify-center shrink-0">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-4 relative z-10 pr-8 sm:pr-12 md:py-1">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white overflow-hidden bg-white text-[#00689D] font-display text-xl sm:text-2xl font-bold flex items-center justify-center shrink-0 shadow-sm">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              initials
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="font-display text-lg sm:text-2xl font-bold truncate">
              {displayName}
            </h1>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-blue-50 mt-0.5">
              <span>Peace Advocate</span>
              {emailVerified && <ShieldCheck className="w-4 h-4 fill-white text-[#00689D]" />}
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 bg-[#00588A]/85 px-2.5 py-1 rounded-full text-[11px] sm:text-xs text-white max-w-full">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{email}</span>
            </div>
          </div>
        </div>

        <div className="absolute right-2 bottom-1 pointer-events-none">
          <FlyingDoveEmblem className="w-20 h-16 sm:w-24 sm:h-20" tone="soft" />
        </div>
      </section>

      {/* Responsive 2-Column Layout on Tablet/Desktop */}
      <div className="px-3.5 sm:px-6 md:px-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-4">
          {/* 4-Column Stat Strip */}
          <section className="bg-[#EEF6FC] rounded-2xl py-3.5 px-1 grid grid-cols-4 divide-x divide-slate-400/50 text-center tabular-nums">
            <div className="px-1 min-w-0">
              <BookOpen className="w-5 h-5 text-[#00689D] mx-auto mb-1" />
              <div className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">7</div>
              <div className="text-[10px] sm:text-[11px] font-medium text-[#0B2D52] truncate">
                Targets
              </div>
            </div>
            <div className="px-1 min-w-0">
              <Award className="w-5 h-5 text-[#00689D] mx-auto mb-1" />
              <div className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">
                {bookmarks.length}
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-[#0B2D52] truncate">
                Saved
              </div>
            </div>
            <div className="px-1 min-w-0">
              <Trophy className="w-5 h-5 text-[#00689D] mx-auto mb-1" />
              <div className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">
                {points}
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-[#0B2D52] truncate">
                Points
              </div>
            </div>
            <div className="px-1 min-w-0">
              <BarChart2 className="w-5 h-5 text-[#00689D] mx-auto mb-1" />
              <div className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">
                {progressPct}%
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-[#0B2D52] truncate">
                Progress
              </div>
            </div>
          </section>

          {/* Our Goal Banner */}
          <section className="bg-[#D8ECFE] rounded-2xl px-3.5 sm:px-4 py-3.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <Target className="w-8 h-8 sm:w-9 sm:h-9 text-[#00689D] shrink-0" />
              <div className="w-px h-9 bg-[#90C4F2] shrink-0" />
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">
                  Our Goal
                </h2>
                <p className="text-[11px] text-[#0B2D52] truncate">
                  A more peaceful and just world.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'learning' })}
              className="min-h-[38px] px-3 rounded-full bg-[#00689D] hover:bg-[#005582] text-white text-[11px] sm:text-xs font-semibold inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              View progress
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </section>
        </div>

        {/* Profile Menu Rows: 1-col Mobile, 2-col Tablet & Desktop */}
        <section
          className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-2.5"
          aria-label="Profile options"
        >
          {menuRows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.title}
                type="button"
                onClick={row.onClick}
                className="w-full bg-white hover:bg-slate-50 rounded-2xl px-4 py-3.5 flex items-center gap-3.5 text-left shadow-xs border border-slate-100 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EEF6FC] text-[#00689D] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display text-sm sm:text-base font-bold text-[#0B2D52]">
                    {row.title}
                  </div>
                  <div className="text-xs text-slate-600 truncate">{row.subtitle}</div>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
}
