import { ArrowRight, Bell, Landmark, Scale, Search, Shield, Users } from 'lucide-react';
import { useState } from 'react';
import { FlyingDoveEmblem, ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES } from '../data/civicContent';
import type { ScreenRoute, UserProfile } from '../types/models';

interface HomeDashboardProps {
  profile: UserProfile | null;
  fallbackName: string;
  photoUrl?: string | null;
  unreadCount: number;
  onOpenNotifications: () => void;
  onNavigate: (route: ScreenRoute, initialSearch?: string) => void;
}

export function HomeDashboard({
  profile,
  fallbackName,
  photoUrl,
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
    <div className="bg-[#00689D] lg:bg-transparent lg:space-y-6">
      {/* Top Figma Blue Header */}
      <header className="px-5 pt-4 pb-5 flex items-center justify-between text-white lg:bg-[#00689D] lg:rounded-3xl lg:px-7">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'sdg16' })}
          aria-label="Justice Connect SDG 16"
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl"
        >
          <FlyingDoveEmblem className="w-12 h-11" tone="white" />
          <span className="hidden sm:inline font-display font-bold text-lg tracking-tight">
            Justice Connect
          </span>
        </button>

        <div className="flex items-center gap-3">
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
            className="w-11 h-11 rounded-full border-2 border-white/80 overflow-hidden bg-white text-[#00689D] font-display text-sm font-bold flex items-center justify-center shrink-0"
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

      {/* Rounded White Main Body */}
      <div className="bg-white rounded-t-[28px] lg:rounded-3xl px-5 pt-5 pb-8 sm:px-7 lg:border lg:border-slate-200 space-y-6">
        {/* Pill Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative">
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
            className="w-full h-48 sm:h-56 object-cover opacity-80 group-hover:scale-[1.02] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#005B94]/90 via-[#00689D]/55 to-transparent" />
          <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between text-white">
            <div className="flex items-start justify-between">
              <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight drop-shadow-xs">
                SDG 16
              </span>
              <FlyingDoveEmblem className="w-16 h-14 sm:w-20 sm:h-16" tone="white" />
            </div>
            <div className="max-w-md">
              <p className="text-xs sm:text-sm font-medium text-blue-50">
                Peace, Justice and Strong Institutions · Tap to explore all 7 UN targets
              </p>
            </div>
          </div>
        </button>

        {/* Key Focus Areas */}
        <section aria-labelledby="focus-areas-heading">
          <div className="flex items-center justify-between mb-4">
            <h2
              id="focus-areas-heading"
              className="font-display text-xl font-bold text-[#0B2D52]"
            >
              Key Focus Areas
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'tab', tab: 'learn' })}
              className="min-h-[40px] px-2 inline-flex items-center gap-1 text-sm font-semibold text-[#00689D] hover:underline"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <button
                  key={area.label}
                  type="button"
                  onClick={() => onNavigate(area.route)}
                  className="bg-[#E5F0FA] hover:bg-[#D7E8F8] rounded-2xl p-5 min-h-[132px] flex flex-col items-center justify-center text-center transition-colors group"
                >
                  <Icon className="w-10 h-10 text-[#00689D] mb-2.5 stroke-[2] group-hover:scale-105 transition-transform" />
                  <span className="font-display text-sm font-bold text-[#005582] leading-snug whitespace-pre-line">
                    {area.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
