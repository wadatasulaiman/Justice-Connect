import {
  Calendar,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Plus,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../components/BrandEmblem';
import { APP_IMAGES, CURATED_INITIATIVES } from '../data/civicContent';
import {
  addPostComment,
  createCommunityPost,
  deleteCommunityPost,
  getMyRsvpStatus,
  listCommunityPosts,
  listPostComments,
  togglePostRsvp,
} from '../services/firestoreService';
import {
  type CommunityComment,
  type CommunityPost,
  type CommunityTopic,
  FIELD_LIMITS,
} from '../types/models';

interface CommunityEngagementScreenProps {
  uid: string;
  displayName: string;
  emailVerified: boolean;
}

const TOPIC_FILTERS = [
  'All',
  'Peacebuilding Activity',
  'Educational Discussion',
  'Community Initiative',
] as const;

const TOPICS: CommunityTopic[] = [
  'Peacebuilding Activity',
  'Educational Discussion',
  'Community Initiative',
];

export function CommunityEngagementScreen({
  uid,
  displayName,
  emailVerified,
}: CommunityEngagementScreenProps) {
  const [filter, setFilter] = useState<(typeof TOPIC_FILTERS)[number]>('All');
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Create Post Drawer/Modal state
  const [showCreate, setShowCreate] = useState(false);
  const [topic, setTopic] = useState<CommunityTopic>('Peacebuilding Activity');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [location, setLocation] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  // Active post discussion state
  const [expandedPostId, setExpandedPostId] = useState<string>('');
  const [commentsByPost, setCommentsByPost] = useState<Record<string, CommunityComment[]>>({});
  const [loadingCommentsId, setLoadingCommentsId] = useState<string>('');
  const [commentDraft, setCommentDraft] = useState('');
  const [postingComment, setPostingComment] = useState(false);
  const [rsvpMap, setRsvpMap] = useState<Record<string, boolean>>({});
  const [curatedJoined, setCuratedJoined] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setErrorMsg('');
      try {
        const loaded = await listCommunityPosts();
        if (active) setPosts(loaded);
      } catch (err) {
        if (active) {
          setErrorMsg(err instanceof Error ? err.message : 'Unable to load community posts.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleDiscussion = async (postId: string) => {
    if (expandedPostId === postId) {
      setExpandedPostId('');
      return;
    }
    setExpandedPostId(postId);
    setCommentDraft('');
    setLoadingCommentsId(postId);
    try {
      const [cmts, joined] = await Promise.all([
        listPostComments(postId),
        getMyRsvpStatus(postId, uid),
      ]);
      setCommentsByPost((prev) => ({ ...prev, [postId]: cmts }));
      setRsvpMap((prev) => ({ ...prev, [postId]: joined }));
    } catch {
      // Handled gracefully
    } finally {
      setLoadingCommentsId('');
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!emailVerified) {
      setFormError('Verify your email address first to publish a community post.');
      return;
    }
    if (title.trim().length < FIELD_LIMITS.postTitleMin) {
      setFormError(`Title must be at least ${FIELD_LIMITS.postTitleMin} characters.`);
      return;
    }
    if (summary.trim().length < FIELD_LIMITS.postSummaryMin) {
      setFormError(`Summary must be at least ${FIELD_LIMITS.postSummaryMin} characters.`);
      return;
    }

    setCreating(true);
    try {
      const created = await createCommunityPost(uid, displayName, {
        topic,
        title: title.trim(),
        summary: summary.trim(),
        location: location.trim() || 'Community Online Forum',
        eventDate: eventDate.trim() || 'Ongoing',
      });
      setPosts((prev) => [created, ...prev]);
      setTitle('');
      setSummary('');
      setLocation('');
      setEventDate('');
      setShowCreate(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not publish post.');
    } finally {
      setCreating(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteCommunityPost(postId);
      setPosts((prev) => prev.filter((p) => p.postId !== postId));
      if (expandedPostId === postId) setExpandedPostId('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to delete post.');
    }
  };

  const handleAddComment = async (postId: string) => {
    const trimmed = commentDraft.trim();
    if (trimmed.length < FIELD_LIMITS.commentMin || !emailVerified) return;

    setPostingComment(true);
    try {
      const added = await addPostComment(postId, uid, displayName, trimmed);
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), added],
      }));
      setCommentDraft('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to add comment.');
    } finally {
      setPostingComment(false);
    }
  };

  const handleToggleRsvp = async (postId: string) => {
    if (!emailVerified) return;
    const current = Boolean(rsvpMap[postId]);
    try {
      const next = await togglePostRsvp(postId, uid, displayName, current);
      setRsvpMap((prev) => ({ ...prev, [postId]: next }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update participation.');
    }
  };

  const filteredPosts =
    filter === 'All' ? posts : posts.filter((p) => p.topic === filter);
  const filteredCurated =
    filter === 'All'
      ? CURATED_INITIATIVES
      : CURATED_INITIATIVES.filter((c) => c.topic === filter);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="jc-card bg-white rounded-3xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-5 aspect-[16/10] md:aspect-auto bg-[#E5F0FA]">
          <ImageWithFallback
            src={APP_IMAGES.communityPlaza}
            alt="Residents collaborating in a sunlit civic plaza workshop"
            fallbackTitle="Community Engagement"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-7 p-5 sm:p-7 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#00689D] mb-2">
              <Users className="w-4 h-4 shrink-0" />
              <span>Community Engagement</span>
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0B2D52] mb-2 text-balance">
              Peacebuilding Activities & Civic Discussions
            </h1>
            <p className="text-sm text-slate-600 jc-muted leading-relaxed">
              Connect with neighbors, start educational threads on human rights, and join local SDG 16 initiatives.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              disabled={!emailVerified}
              onClick={() => setShowCreate(true)}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-[#00689D] hover:bg-[#004A73] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Start Initiative or Discussion</span>
            </button>
          </div>
        </div>
      </section>

      {/* Topic Filter */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl w-full sm:w-fit max-w-full">
        {TOPIC_FILTERS.map((item) => {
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

      {errorMsg && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMsg}
        </div>
      )}

      {/* Community Member Posts (Firestore) */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0B2D52]">
          Member Discussions & Local Initiatives
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" aria-busy="true">
            <div className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            <div className="h-28 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-7 text-center">
            <p className="text-sm font-semibold text-[#0B2D52]">
              No member posts in this topic yet
            </p>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Be the first to start a peacebuilding dialogue or local initiative below.
            </p>
            {emailVerified && (
              <button
                type="button"
                onClick={() => setShowCreate(true)}
                className="min-h-[42px] px-4 rounded-xl bg-[#E5F0FA] text-[#00689D] hover:bg-[#D8ECFE] text-xs font-semibold"
              >
                Create First Post
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {filteredPosts.map((post) => {
              const isExpanded = expandedPostId === post.postId;
              const isOwner = post.authorId === uid;
              const comments = commentsByPost[post.postId] || [];
              const isJoined = Boolean(rsvpMap[post.postId]);

              return (
                <article
                  key={post.postId}
                  className="jc-card min-w-0 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                        <span className="font-semibold text-[#00689D]">{post.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">By {post.authorName}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B2D52] break-words">
                        {post.title}
                      </h3>
                    </div>

                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.postId)}
                        aria-label="Delete post"
                        className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-slate-600 jc-muted mt-2 leading-relaxed break-words">
                    {post.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {post.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {post.eventDate}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleDiscussion(post.postId)}
                      className="min-h-[40px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2D52] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      {isExpanded ? 'Close Discussion' : 'Discussion & RSVP'}
                    </button>

                    {isExpanded && emailVerified && (
                      <button
                        type="button"
                        onClick={() => handleToggleRsvp(post.postId)}
                        className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          isJoined
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-[#E5F0FA] text-[#00689D] hover:bg-[#D8ECFE]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isJoined ? 'Participating' : 'Join Initiative'}
                      </button>
                    )}
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                      {loadingCommentsId === post.postId ? (
                        <p className="text-xs text-slate-500">Loading discussion...</p>
                      ) : comments.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          No replies yet. Share your perspective constructively.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {comments.map((cmt) => (
                            <div
                              key={cmt.commentId}
                              className="rounded-xl bg-slate-50 p-3 text-xs sm:text-sm"
                            >
                              <div className="font-semibold text-[#0B2D52] mb-0.5">
                                {cmt.authorName}
                              </div>
                              <p className="text-slate-700 leading-relaxed break-words">{cmt.body}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {emailVerified && (
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                          <input
                            type="text"
                            maxLength={FIELD_LIMITS.commentMax}
                            value={commentDraft}
                            onChange={(e) => setCommentDraft(e.target.value)}
                            placeholder="Write a constructive reply..."
                            aria-label="Reply to discussion"
                            className="w-full min-w-0 sm:flex-1 min-h-[42px] px-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                          />
                          <button
                            type="button"
                            disabled={postingComment || commentDraft.trim().length < 2}
                            onClick={() => handleAddComment(post.postId)}
                            className="min-h-[42px] px-4 rounded-xl bg-[#00689D] hover:bg-[#004A73] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 shrink-0"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Reply
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Curated Civic Programs */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#0B2D52]">
          Featured Civic Programs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCurated.map((item) => {
            const joined = Boolean(curatedJoined[item.id]);
            return (
              <article
                key={item.id}
                className="jc-card min-w-0 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-semibold text-[#00689D] mb-1">{item.topic}</div>
                  <h3 className="font-display text-base font-bold text-[#0B2D52] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 jc-muted leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="text-xs text-slate-500 space-y-1">
                    <div>{item.organizer}</div>
                    <div>
                      {item.dateLabel} · {item.location}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setCuratedJoined((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className={`w-full min-h-[40px] rounded-xl text-xs font-semibold transition-colors ${
                      joined
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-[#E5F0FA] text-[#00689D] hover:bg-[#D8ECFE]'
                    }`}
                  >
                    {joined ? 'Interest Saved' : 'Express Interest'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Create Post Modal */}
      {showCreate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-post-heading"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 id="create-post-heading" className="font-display text-lg font-bold text-[#0B2D52]">
                Start Community Post
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setShowCreate(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Topic</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`min-h-[40px] px-2.5 rounded-xl border text-xs font-medium ${
                        topic === t
                          ? 'border-[#00689D] bg-[#E5F0FA] text-[#0B2D52] font-semibold'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="post-title" className="block text-xs font-semibold text-slate-700 mb-1">
                  Title
                </label>
                <input
                  id="post-title"
                  type="text"
                  maxLength={FIELD_LIMITS.postTitleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Neighborhood Restorative Dialogue Session"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                  required
                />
              </div>

              <div>
                <label htmlFor="post-summary" className="block text-xs font-semibold text-slate-700 mb-1">
                  Details & Goals
                </label>
                <textarea
                  id="post-summary"
                  rows={4}
                  maxLength={FIELD_LIMITS.postSummaryMax}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Share how neighbors can join, learn, or collaborate peacefully..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="post-loc" className="block text-xs font-semibold text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    id="post-loc"
                    type="text"
                    maxLength={FIELD_LIMITS.postLocationMax}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Civic Hall or Online"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                  />
                </div>
                <div>
                  <label htmlFor="post-date" className="block text-xs font-semibold text-slate-700 mb-1">
                    Schedule
                  </label>
                  <input
                    id="post-date"
                    type="text"
                    maxLength={FIELD_LIMITS.eventDateMax}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g., Next Saturday, 11 AM"
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-[#0B2D52] focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="min-h-[44px] px-5 rounded-xl bg-[#00689D] hover:bg-[#004A73] text-white text-sm font-semibold disabled:opacity-60"
                >
                  {creating ? 'Publishing...' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
