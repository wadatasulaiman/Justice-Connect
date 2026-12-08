import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2, Globe2 } from 'lucide-react';
import { SDG16_TARGETS } from '../data/civicContent';
import type { Bookmark as BookmarkModel, BookmarkItemType, ScreenRoute } from '../types/models';

interface Sdg16InfoScreenProps {
  bookmarks: BookmarkModel[];
  onToggleBookmark: (id: string, type: BookmarkItemType, title: string) => Promise<void>;
  onNavigate: (route: ScreenRoute) => void;
  emailVerified: boolean;
}

export function Sdg16InfoScreen({
  bookmarks,
  onToggleBookmark,
  onNavigate,
  emailVerified,
}: Sdg16InfoScreenProps) {
  const savedSet = new Set(bookmarks.map((b) => b.bookmarkId));

  return (
    <div className="space-y-6">
      <div className="hidden lg:flex items-center">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'tab', tab: 'learn' })}
          className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#00689D]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Learn
        </button>
      </div>

      {/* SDG 16 Overview Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#00689D] to-[#004A73] text-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2.5 text-blue-100 text-xs font-semibold mb-2">
          <Globe2 className="w-4 h-4" />
          <span>United Nations Sustainable Development Goal 16</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-balance">
          Peace, Justice and Strong Institutions
        </h1>
        <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-3xl">
          SDG 16 calls on societies to promote peaceful and inclusive communities, provide equal access to justice for all, and build effective, accountable, and transparent institutions at every level.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/15">
          <div>
            <div className="font-display text-xl font-bold tabular-nums">12 Targets</div>
            <p className="text-xs text-blue-100 mt-0.5">
              Covering rule of law, anti-corruption, and fundamental freedoms
            </p>
          </div>
          <div>
            <div className="font-display text-xl font-bold tabular-nums">100% Equal</div>
            <p className="text-xs text-blue-100 mt-0.5">
              Access to justice and non-discriminatory public protections
            </p>
          </div>
          <div>
            <div className="font-display text-xl font-bold tabular-nums">Open Civic</div>
            <p className="text-xs text-blue-100 mt-0.5">
              Participatory governance anchored in public accountability
            </p>
          </div>
        </div>
      </section>

      {/* Targets Breakdown */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#0B2D52]">
            Core SDG 16 Targets & Citizen Actions
          </h2>
          {!emailVerified && (
            <span className="text-xs text-slate-500">Verify email to save bookmarks</span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {SDG16_TARGETS.map((target) => {
            const isSaved = savedSet.has(target.id);
            return (
              <article
                key={target.id}
                className="jc-card min-w-0 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="text-xs font-semibold text-[#00689D]">{target.code}</span>
                    <button
                      type="button"
                      disabled={!emailVerified}
                      onClick={() => onToggleBookmark(target.id, 'sdg16', `${target.code}: ${target.title}`)}
                      aria-label={isSaved ? `Remove ${target.code} bookmark` : `Save ${target.code}`}
                      className="min-h-[40px] min-w-[40px] -mt-2 -mr-2 flex items-center justify-center rounded-xl text-slate-500 hover:text-[#00689D] hover:bg-[#E5F0FA] disabled:opacity-40 transition-colors"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-5 h-5 text-[#00689D]" />
                      ) : (
                        <Bookmark className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B2D52] mb-2">
                    {target.title}
                  </h3>
                  <p className="text-sm text-slate-600 jc-muted leading-relaxed mb-4">
                    {target.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#00689D] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-[#0B2D52]">What you can do: </strong>
                    {target.citizenAction}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
