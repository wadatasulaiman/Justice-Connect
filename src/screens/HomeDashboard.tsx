import { ArrowRight, Bell, FileText, Landmark, Scale, Search, Shield, Users } from 'lucide-react';
import { useState } from 'react';
import { FlyingDoveEmblem, ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES, SDG16_TARGETS } from '../data/civicContent';
import type { InjusticeReport, ScreenRoute, UserProfile } from '../types/models';

interface HomeDashboardProps {
  profile: UserProfile | null;
  fallbackName: string;
  photoUrl?: string | null;
  reports: InjusticeReport[];
  unreadCount: number;
  onOpenNotifications: () => void;
  onNavigate: (route: ScreenRoute, initialSearch?: string) => void;
}

export function HomeDashboard({
  profile,
  fallbackName,
  photoUrl,
  reports,
  unreadCount,
  onOpenNotifications,
  onNavigate,
}: HomeDashboardProps) {
  const [searchText, setSearchText] = useState('');

  const initials = (profile?.displayName || fallbackName || 'JC')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate({ type: 'tab', tab: 'learn' }, searchText.trim());
  };

  const focusAreas: {
    label: string;
    icon: typeof Shield;
    route: ScreenRoute;
  }[] = [
    { label: 'Peace\n& security', icon: Shield, route: { type: 'peace' } },
    { label: 'Strong\ninstitution', icon: Landmark, route: { type: 'sdg16' } },
    { label: 'Justice\nfor All', icon: Scale, route: { type: 'justice' } },
    { label: 'Human\nRights', icon: Users, route: { type: 'justice' } },
  ];

  return (
    <div className="bg-[#00689D] md:bg-transparent md:space-y-6">
      {/* Mobile Figma Top Header (Hidden on Tablet/Desktop where AppShell provides adaptive nav) */}
      <header className="md:hidden px-4 pt-4 pb-5 flex items-center justify-between text-white">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'sdg16' })}
          aria-label="Justice Connect SDG 16"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl"
        >
          <FlyingDoveEmblem className="w-11 h-10" tone="white" />
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-white/15 transition-colors"
          >
            <Bell className="w-6 h-6 fill-white text-white" />
            {unreadCount > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#00689D] absolute top-2.5 right-2.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ type: 'tab', tab: 'profile' })}
            aria-label="Open profile"
            className="w-10 h-10 rounded-full border-2 border-white/80 overflow-hidden bg-white text-[#00689D] font-display text-xs font-bold flex items-center justify-center shrink-0"
          >
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={profile?.displayName || fallbackName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              initials
            )}
          </button>
        </div>
      </header>

      {/* Main White Content Container */}
      <div className="bg-white rounded-t-[28px] md:rounded-3xl px-4 pt-5 pb-8 sm:px-6 lg:p-7 md:border md:border-slate-200 space-y-6">
        {/* Top Welcome + Search Row on Tablet & Desktop */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="hidden md:block min-w-0">
            <p className="text-xs font-semibold text-[#00689D]">
              UN Sustainable Development Goal 16
            </p>
            <h1 className="font-display text-2xl font-bold text-[#0B2D52] truncate">
              Welcome back, {(profile?.displayName || fallbackName || 'Member').split(' ')[0]}
            </h1>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative w-full md:max-w-sm">
            <Search className="w-5 h-5 text-slate-700 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search SDGs or topics."
              aria-label="Search SDGs or topics"
              className="w-full min-h-[48px] pl-12 pr-4 rounded-full bg-[#E5EEF7] text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#00689D]"
            />
          </form>
        </div>

        {/* Featured SDG 16 Visual Hero Card */}
        <button
          type="button"
          onClick={() => onNavigate({ type: 'sdg16' })}
          className="w-full text-left relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#00689D] to-[#004A73] shadow-sm group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00689D]"
        >
          <ImageWithFallback
            src={APP_IMAGES.heroCivic}
            alt="SDG 16 Peace, Justice and Strong Institutions"
            fallbackTitle="SDG 16"
            className="w-full h-44 sm:h-52 lg:h-60 object-cover opacity-80 group-hover:scale-[1.02] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#005B94]/90 via-[#00689D]/55 to-transparent" />
          <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-between text-white">
            <div className="flex items-start justify-between">
              <span className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight drop-shadow-xs">
                SDG 16
              </span>
              <FlyingDoveEmblem className="w-14 h-12 sm:w-20 sm:h-16" tone="white" />
            </div>
            <div className="max-w-lg">
              <p className="text-xs sm:text-sm font-medium text-blue-50">
                Peace, Justice and Strong Institutions · Tap to explore all 7 UN targets
              </p>
            </div>
          </div>
        </button>

        {/* Key Focus Areas: 2x2 on Mobile/Tablet, 4-column on Desktop */}
        <section aria-labelledby="focus-areas-heading">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="focus-areas-heading"
              className="font-display text-lg sm:text-xl font-bold text-[#0B2D52]"
            >
              Key Focus Areas
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'tab', tab: 'learn' })}
              className="min-h-[40px] px-2 inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#00689D] hover:underline whitespace-nowrap"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <button
                  key={area.label}
                  type="button"
                  onClick={() => onNavigate(area.route)}
                  className="bg-[#E5F0FA] hover:bg-[#D7E8F8] rounded-2xl p-4 sm:p-5 min-h-[120px] flex flex-col items-center justify-center text-center transition-colors group"
                >
                  <Icon className="w-9 h-9 sm:w-10 sm:h-10 text-[#00689D] mb-2 stroke-[2] group-hover:scale-105 transition-transform" />
                  <span className="font-display text-xs sm:text-sm font-bold text-[#005582] leading-snug whitespace-pre-line">
                    {area.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Multi-column Tablet & Desktop Dashboard Insights */}
        <section className="hidden md:grid md:grid-cols-12 gap-5 pt-2">
          <div className="md:col-span-7 bg-[#F5F9FD] rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[#0B2D52]">
                Priority SDG 16 Targets
              </h3>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'sdg16' })}
                className="text-xs font-semibold text-[#00689D] hover:underline"
              >
                Explore all 7
              </button>
            </div>
            <div className="divide-y divide-slate-200/70">
              {SDG16_TARGETS.slice(0, 3).map((t) => (
                <div key={t.id} className="py-2.5 first:pt-0 last:pb-0">
                  <div className="text-[11px] font-semibold text-[#00689D]">{t.code}</div>
                  <div className="text-sm font-semibold text-[#0B2D52]">{t.title}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 bg-[#F5F9FD] rounded-2xl border border-slate-200/80 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-base font-bold text-[#0B2D52]">
                  Your Confidential Reports
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'account' })}
                  className="text-xs font-semibold text-[#00689D] hover:underline"
                >
                  Manage
                </button>
              </div>
              {reports.length === 0 ? (
                <div className="py-3 text-xs text-slate-600 flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-[#00689D] shrink-0 mt-0.5" />
                  <span>
                    No reports filed yet. You can confidentially document incidents anytime.
                  </span>
                </div>
              ) : (
                <div className="space-y-2">
                  {reports.slice(0, 2).map((rep) => (
                    <div key={rep.reportId} className="bg-white rounded-xl p-3 border border-slate-200/70">
                      <div className="text-[11px] font-semibold text-[#00689D]">
                        {rep.status} · {rep.category}
                      </div>
                      <div className="text-xs font-bold text-[#0B2D52] truncate mt-0.5">
                        {rep.title}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ type: 'report' })}
              className="mt-4 w-full min-h-[42px] rounded-xl bg-[#00689D] hover:bg-[#005582] text-white text-xs font-semibold transition-colors"
            >
              Report Injustice
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
