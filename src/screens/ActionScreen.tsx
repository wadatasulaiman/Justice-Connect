import { Bell, Globe, Megaphone, Menu, ShieldCheck, Users } from 'lucide-react';
import type { ScreenRoute } from '../types/models';

interface ActionScreenProps {
  unreadCount: number;
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

export function ActionScreen({
  unreadCount,
  onOpenDrawer,
  onOpenNotifications,
  onNavigate,
}: ActionScreenProps) {
  const actions = [
    {
      title: 'Volunteer',
      subtitle: 'Support your community.',
      icon: Users,
      route: { type: 'community' } as ScreenRoute,
    },
    {
      title: 'Raise Awareness',
      subtitle: 'Spread messages of peace.',
      icon: Megaphone,
      route: { type: 'community' } as ScreenRoute,
    },
    {
      title: 'Report injustice',
      subtitle: 'speak up for what is right.',
      icon: ShieldCheck,
      route: { type: 'report' } as ScreenRoute,
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Top Atmospheric Banner matching Figma Group_58 */}
      <section className="bg-gradient-to-br from-[#004E89] via-[#0277BD] to-[#0091EA] text-white rounded-b-[28px] md:rounded-3xl px-4 pt-4 pb-8 sm:px-7 relative overflow-hidden">
        <div className="absolute -right-6 top-6 opacity-25 pointer-events-none">
          <Globe className="w-40 h-40 sm:w-48 sm:h-48 stroke-[1]" />
        </div>

        <div className="flex items-center justify-between mb-5 relative z-10 md:hidden">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open menu"
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-xl hover:bg-white/15"
          >
            <Menu className="w-7 h-7" />
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-white/15"
          >
            <Bell className="w-6 h-6 fill-white text-white" />
            {unreadCount > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-[#0277BD] absolute top-2.5 right-2.5" />
            )}
          </button>
        </div>

        <div className="relative z-10 max-w-lg space-y-2 md:py-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Take Action
          </h1>
          <p className="font-display text-base sm:text-lg font-bold text-white">
            Be part of the change.
          </p>
          <p className="text-sm text-blue-50 leading-snug">
            Together we can build a peaceful and just society.
          </p>
        </div>
      </section>

      {/* Our Actions: 1-col Mobile, 2-col Tablet, 3-col Desktop */}
      <section className="px-3.5 sm:px-6 md:px-0 space-y-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2D52]">
            Our Actions
          </h2>
          <div className="w-28 h-1.5 rounded-full bg-[#00689D] mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {actions.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="w-full bg-[#D8ECFE] hover:bg-[#CAE3FC] rounded-2xl p-4 sm:p-5 flex items-center lg:flex-col lg:items-start gap-4 text-left transition-colors shadow-xs"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#B2D9FB] text-[#00689D] flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B2D52]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-900 mt-0.5">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
