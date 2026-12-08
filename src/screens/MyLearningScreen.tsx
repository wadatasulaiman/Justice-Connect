import { ArrowLeft, Bookmark, CheckCircle2, Globe2, Trophy } from 'lucide-react';
import { SDG16_TARGETS } from '../data/civicContent';
import type { Bookmark as BookmarkModel, InjusticeReport, ScreenRoute } from '../types/models';

interface MyLearningScreenProps {
  bookmarks: BookmarkModel[];
  reports: InjusticeReport[];
  onRemoveBookmark: (bookmarkId: string) => Promise<void>;
  onNavigate: (route: ScreenRoute) => void;
}

export function MyLearningScreen({
  bookmarks,
  reports,
  onRemoveBookmark,
  onNavigate,
}: MyLearningScreenProps) {
  const progressPct = Math.min(100, 35 + bookmarks.length * 10 + reports.length * 15);
  const points = bookmarks.length * 25 + reports.length * 50 + 120;

  return (
    <div className="space-y-6">
      <div className="hidden lg:flex items-center">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'tab', tab: 'profile' })}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#00689D]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Profile
        </button>
      </div>

      {/* SDG 16 Progress Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#00689D] to-[#004A73] text-white p-6 sm:p-7 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <div className="text-xs font-semibold text-blue-100">SDG 16 Civic Learning</div>
            <h1 className="font-display text-2xl font-bold mt-0.5">Your Learning Progress</h1>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
            <span>Civic Advocacy Progress</span>
            <span>{progressPct}% · {points} pts</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Saved Bookmarks */}
        <section className="jc-card min-w-0 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-lg font-bold text-[#0B2D52]">
              Saved Guides & Targets ({bookmarks.length})
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'tab', tab: 'learn' })}
              className="text-xs font-semibold text-[#00689D] hover:underline shrink-0"
            >
              Browse Topics
            </button>
          </div>

          {bookmarks.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-200 rounded-2xl px-4">
              <Globe2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-[#0B2D52]">No saved guides yet</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">
                Bookmark SDG 16 targets, peacebuilding articles, or legal resources as you learn.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'sdg16' })}
                className="min-h-[40px] px-4 rounded-xl bg-[#E5F0FA] text-[#00689D] text-xs font-semibold"
              >
                Explore SDG 16 Targets
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {bookmarks.map((bm) => (
                <div key={bm.bookmarkId} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: bm.itemType })}
                    className="text-left min-w-0 flex-1 group"
                  >
                    <div className="text-[11px] font-semibold text-[#00689D] uppercase tracking-wide">
                      {bm.itemType === 'sdg16'
                        ? 'SDG 16 Target'
                        : bm.itemType === 'peace'
                          ? 'Peace & Security'
                          : 'Justice Resource'}
                    </div>
                    <div className="text-sm font-semibold text-[#0B2D52] group-hover:text-[#00689D] truncate">
                      {bm.title}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(bm.bookmarkId)}
                    aria-label={`Remove ${bm.title}`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#00689D] hover:bg-red-50 hover:text-red-600 shrink-0"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recommended SDG 16 Checklist */}
        <section className="jc-card min-w-0 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#0B2D52] mb-4">
            SDG 16 Core Knowledge Checklist
          </h2>
          <div className="divide-y divide-slate-100">
            {SDG16_TARGETS.slice(0, 5).map((target) => {
              const done = bookmarks.some((b) => b.bookmarkId === target.id);
              return (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => onNavigate({ type: 'sdg16' })}
                  className="w-full py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-left hover:bg-slate-50 rounded-xl px-2"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${done ? 'text-[#00689D]' : 'text-slate-300'}`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#00689D]">{target.code}</div>
                      <div className="text-sm font-semibold text-[#0B2D52] truncate">{target.title}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#00689D] shrink-0">
                    {done ? 'Saved' : 'Read'}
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
