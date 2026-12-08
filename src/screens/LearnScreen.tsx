import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  Landmark,
  Menu,
  Scale,
  Search,
  Shield,
  Users,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { FlyingDoveEmblem } from '../components/BrandEmblem';
import {
  JUSTICE_RESOURCES,
  PEACE_ARTICLES,
  SDG16_TARGETS,
} from '../data/civicContent';
import type { ScreenRoute, UserProfile } from '../types/models';

interface LearnScreenProps {
  profile: UserProfile | null;
  fallbackName: string;
  photoUrl?: string | null;
  unreadCount: number;
  initialSearch?: string;
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

export function LearnScreen({
  profile,
  fallbackName,
  photoUrl,
  unreadCount,
  initialSearch = '',
  onOpenDrawer,
  onOpenNotifications,
  onNavigate,
}: LearnScreenProps) {
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    if (initialSearch) setSearch(initialSearch);
  }, [initialSearch]);

  const initials = (profile?.displayName || fallbackName || 'JC')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const term = search.trim().toLowerCase();
  const matchedTargets = term
    ? SDG16_TARGETS.filter(
        (t) =>
          t.title.toLowerCase().includes(term) ||
          t.summary.toLowerCase().includes(term) ||
          t.code.toLowerCase().includes(term),
      )
    : [];
  const matchedPeace = term
    ? PEACE_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(term) ||
          a.summary.toLowerCase().includes(term) ||
          a.category.toLowerCase().includes(term),
      )
    : [];
  const matchedJustice = term
    ? JUSTICE_RESOURCES.filter(
        (r) =>
          r.title.toLowerCase().includes(term) ||
          r.summary.toLowerCase().includes(term) ||
          r.category.toLowerCase().includes(term),
      )
    : [];

  const topics = [
    {
      title: 'Peace &\nsecurity',
      subtitle: 'Learn about peace and safety',
      icon: Shield,
      route: { type: 'peace' } as ScreenRoute,
    },
    {
      title: 'Justice\nfor All',
      subtitle: 'Know your rights and justice.',
      icon: Scale,
      route: { type: 'justice' } as ScreenRoute,
    },
    {
      title: 'Strong\ninstitutions',
      subtitle: 'Build reliable institutions.',
      icon: Landmark,
      route: { type: 'sdg16' } as ScreenRoute,
    },
    {
      title: 'Human\nRights',
      subtitle: 'Learn about human rights for everyone.',
      icon: Users,
      route: { type: 'justice' } as ScreenRoute,
    },
  ];

  return (
    <div className="space-y-5 pb-6">
      {/* Top Figma Blue Atmospheric Header */}
      <section className="bg-gradient-to-br from-[#00689D] via-[#1B7CB2] to-[#3B93C6] text-white rounded-b-[28px] md:rounded-3xl px-4 pt-4 pb-7 sm:px-7 relative overflow-hidden">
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
        </div>

        <div className="relative z-10 pr-20 sm:pr-28 md:py-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Learn
          </h1>
          <p className="text-sm sm:text-base text-blue-50 leading-snug max-w-md">
            Explore Knowledge on SDG 16 and peace building.
          </p>
        </div>

        <div className="absolute right-3 bottom-2 pointer-events-none">
          <FlyingDoveEmblem className="w-24 h-20 sm:w-28 sm:h-24" tone="soft" />
        </div>
      </section>

      <div className="px-3.5 sm:px-6 md:px-0 space-y-6">
        {/* Search Input */}
        <div className="relative max-w-2xl">
          <Search className="w-5 h-5 text-slate-700 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search SDGs or topics."
            aria-label="Search SDGs or topics"
            className="w-full min-h-[48px] pl-12 pr-4 rounded-full bg-[#E5EEF7] text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#00689D]"
          />
        </div>

        {term ? (
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0B2D52]">
              Search Results ({matchedTargets.length + matchedPeace.length + matchedJustice.length})
            </h2>
            {matchedTargets.length + matchedPeace.length + matchedJustice.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-600">
                No topics matched &ldquo;{search}&rdquo;. Try &ldquo;peace&rdquo;, &ldquo;rights&rdquo;, or &ldquo;legal&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {matchedTargets.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onNavigate({ type: 'sdg16' })}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-[#00689D]"
                  >
                    <div className="text-xs font-semibold text-[#00689D]">SDG 16 · {t.code}</div>
                    <div className="text-sm font-bold text-[#0B2D52]">{t.title}</div>
                  </button>
                ))}
                {matchedPeace.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onNavigate({ type: 'peace' })}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-[#00689D]"
                  >
                    <div className="text-xs font-semibold text-[#00689D]">Peace & Security</div>
                    <div className="text-sm font-bold text-[#0B2D52]">{a.title}</div>
                  </button>
                ))}
                {matchedJustice.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onNavigate({ type: 'justice' })}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-[#00689D]"
                  >
                    <div className="text-xs font-semibold text-[#00689D]">Justice Resources</div>
                    <div className="text-sm font-bold text-[#0B2D52]">{r.title}</div>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Learning Topics Grid: 1-col on narrow mobile, 2-col on Tablet, 4-col on wide Desktop or balanced 2x2 */}
            <section>
              <div className="flex items-center justify-between mb-3.5">
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950">
                  Learning Topics
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'sdg16' })}
                  className="min-h-[38px] px-2 inline-flex items-center gap-1 text-xs font-bold text-[#00689D] hover:underline whitespace-nowrap"
                >
                  See All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {topics.map((topic) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={topic.title}
                      type="button"
                      onClick={() => onNavigate(topic.route)}
                      className="bg-[#E8F1FA] hover:bg-[#DCEAF8] rounded-2xl p-4 text-left transition-colors flex flex-col justify-between min-h-[124px]"
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-9 h-9 text-[#00689D] shrink-0 stroke-[2]" />
                          <span className="font-display text-sm sm:text-base font-bold text-[#0B2D52] leading-tight whitespace-pre-line">
                            {topic.title}
                          </span>
                        </div>
                        <span className="w-6 h-6 rounded-full bg-white text-[#00689D] flex items-center justify-center shrink-0 shadow-xs">
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 mt-3 leading-snug">{topic.subtitle}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* SDG 16 Knowledge Hub Banner */}
            <button
              type="button"
              onClick={() => onNavigate({ type: 'sdg16' })}
              className="w-full bg-[#00689D] hover:bg-[#005582] text-white rounded-2xl px-4 sm:px-6 py-4 flex items-center justify-between gap-4 shadow-sm transition-colors text-left"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <BookOpen className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 stroke-[1.8]" />
                <div className="w-px h-10 bg-white/40 shrink-0" />
                <div className="min-w-0">
                  <div className="font-display text-base sm:text-lg font-bold truncate">
                    SDG 16 Knowledge Hub
                  </div>
                  <div className="text-xs text-blue-100 mt-0.5 truncate">
                    Learn • Understand • Take Action
                  </div>
                </div>
              </div>

              <span className="w-9 h-9 rounded-full bg-white text-[#00689D] flex items-center justify-center shrink-0">
                <ArrowRight className="w-5 h-5" />
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
