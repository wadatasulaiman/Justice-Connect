import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  PhoneCall,
  Scale,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES, JUSTICE_RESOURCES } from '../data/civicContent';
import type { Bookmark as BookmarkModel, BookmarkItemType, ScreenRoute } from '../types/models';

interface JusticeResourcesScreenProps {
  bookmarks: BookmarkModel[];
  onToggleBookmark: (id: string, type: BookmarkItemType, title: string) => Promise<void>;
  onNavigate: (route: ScreenRoute) => void;
  emailVerified: boolean;
}

const RESOURCE_FILTERS = [
  'All',
  'Human Rights',
  'Legal Awareness',
  'Access to Justice',
  'Support Helplines',
] as const;

export function JusticeResourcesScreen({
  bookmarks,
  onToggleBookmark,
  onNavigate,
  emailVerified,
}: JusticeResourcesScreenProps) {
  const [filter, setFilter] = useState<(typeof RESOURCE_FILTERS)[number]>('All');
  const [queryText, setQueryText] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const savedSet = new Set(bookmarks.map((b) => b.bookmarkId));

  const filtered = JUSTICE_RESOURCES.filter((item) => {
    const matchesCategory = filter === 'All' || item.category === filter;
    const q = queryText.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.organization.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // Fallback ignored gracefully
    }
  };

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

      {/* Header Banner */}
      <section className="jc-card bg-white rounded-3xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-[#E5F0FA]">
          <ImageWithFallback
            src={APP_IMAGES.justiceLibrary}
            alt="Public legal aid resource center desk"
            fallbackTitle="Justice Resources"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#00689D] mb-2">
            <Scale className="w-4 h-4 shrink-0" />
            <span>Justice Resources</span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0B2D52] mb-2 text-balance">
            Human Rights, Legal Awareness & Free Support
          </h1>
          <p className="text-sm text-slate-600 jc-muted leading-relaxed">
            Equal access to justice starts with clear information. Explore rights guides, pro bono legal aid clinics, and confidential helplines.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Filter legal guides, rights topics, or organizations..."
            aria-label="Filter justice resources"
            className="w-full min-h-[46px] pl-11 pr-4 rounded-2xl bg-white border border-slate-200 text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D] focus:border-[#00689D]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl w-full sm:w-fit max-w-full">
          {RESOURCE_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`min-h-[40px] px-3 sm:px-3.5 rounded-xl text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-[#00689D] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B2D52]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resource Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-sm font-semibold text-[#0B2D52]">No resources match your filter</p>
          <p className="text-xs text-slate-500 mt-1">
            Clear your search text or switch back to &ldquo;All&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((res) => {
            const isSaved = savedSet.has(res.id);
            const copied = copiedId === res.id;
            return (
              <article
                key={res.id}
                className="jc-card min-w-0 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="text-xs text-slate-500 min-w-0">
                      <span className="font-semibold text-[#00689D]">{res.category}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span className="break-words">{res.organization}</span>
                    </div>
                    <button
                      type="button"
                      disabled={!emailVerified}
                      onClick={() => onToggleBookmark(res.id, 'justice', res.title)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark resource'}
                      className="min-h-[40px] min-w-[40px] -mt-2 -mr-2 flex items-center justify-center rounded-xl text-slate-500 hover:text-[#00689D] hover:bg-[#E5F0FA] disabled:opacity-40 shrink-0"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-5 h-5 text-[#00689D]" />
                      ) : (
                        <Bookmark className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#0B2D52] mb-2">
                    {res.title}
                  </h2>
                  <p className="text-sm text-slate-600 jc-muted leading-relaxed mb-4">
                    {res.summary}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {res.guidance.map((line) => (
                      <li key={line} className="text-xs text-slate-700 leading-relaxed flex gap-2">
                        <span className="text-[#00689D] font-bold shrink-0" aria-hidden="true">
                          •
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500">{res.contactLabel}</div>
                    <div className="font-mono-tabular text-xs font-semibold text-[#0B2D52] truncate">
                      {res.contactValue}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(res.id, res.contactValue)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[#E5F0FA] hover:bg-[#D8ECFE] text-[#00689D] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        {res.contactValue.includes('@') ? (
                          <Copy className="w-3.5 h-3.5" />
                        ) : (
                          <PhoneCall className="w-3.5 h-3.5" />
                        )}
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
