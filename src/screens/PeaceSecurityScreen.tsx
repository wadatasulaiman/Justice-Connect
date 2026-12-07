import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Shield,
} from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES, PEACE_ARTICLES } from '../data/civicContent';
import type { Bookmark as BookmarkModel, BookmarkItemType, ScreenRoute } from '../types/models';

interface PeaceSecurityScreenProps {
  bookmarks: BookmarkModel[];
  onToggleBookmark: (id: string, type: BookmarkItemType, title: string) => Promise<void>;
  onNavigate: (route: ScreenRoute) => void;
  emailVerified: boolean;
}

const CATEGORIES = [
  'All',
  'Conflict Resolution',
  'Personal Safety',
  'Community Dialogue',
] as const;

export function PeaceSecurityScreen({
  bookmarks,
  onToggleBookmark,
  onNavigate,
  emailVerified,
}: PeaceSecurityScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [expandedId, setExpandedId] = useState<string>(PEACE_ARTICLES[0].id);
  const savedSet = new Set(bookmarks.map((b) => b.bookmarkId));

  const filtered =
    selectedCategory === 'All'
      ? PEACE_ARTICLES
      : PEACE_ARTICLES.filter((a) => a.category === selectedCategory);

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

      {/* Editorial Hero */}
      <section className="jc-card bg-white rounded-3xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-blue-50">
          <ImageWithFallback
            src={APP_IMAGES.peaceMediation}
            alt="Community members in a calm mediation circle"
            fallbackTitle="Peace & Security"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-2">
            <Shield className="w-4 h-4" />
            <span>Peace & Security</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mb-2 text-balance">
            Peaceful Conflict Resolution & Safety Awareness
          </h1>
          <p className="text-sm text-slate-600 jc-muted leading-relaxed">
            Evidence-based de-escalation steps, personal safety protocols, and restorative community dialogue guides for everyday civic life.
          </p>
        </div>
      </section>

      {/* Filter Segmented Control */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl w-fit">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filtered.map((article) => {
          const isOpen = expandedId === article.id;
          const isSaved = savedSet.has(article.id);
          return (
            <article
              key={article.id}
              className="jc-card bg-white rounded-2xl border border-slate-200 p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-semibold text-blue-700">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {article.title}
                  </h2>
                  <p className="text-sm text-slate-600 jc-muted mt-1.5 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!emailVerified}
                  onClick={() => onToggleBookmark(article.id, 'peace', article.title)}
                  aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-blue-700 hover:bg-blue-50 disabled:opacity-40"
                >
                  {isSaved ? (
                    <BookmarkCheck className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Bookmark className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : article.id)}
                  className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  {isOpen ? (
                    <>
                      Hide Action Checklist
                      <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Read Action Checklist ({article.steps.length} steps)
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>

                {isOpen && (
                  <ol className="mt-3 space-y-2.5">
                    {article.steps.map((step, index) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-1" />
                        <span>
                          <span className="font-semibold text-slate-900 mr-1 tabular-nums">
                            {index + 1}.
                          </span>
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
