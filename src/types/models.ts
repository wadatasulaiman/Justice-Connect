export type MainTab = 'home' | 'learn' | 'action' | 'profile';

export type ScreenRoute =
  | { type: 'tab'; tab: MainTab }
  | { type: 'sdg16' }
  | { type: 'peace' }
  | { type: 'justice' }
  | { type: 'report' }
  | { type: 'community' }
  | { type: 'account' }
  | { type: 'learning' }
  | { type: 'settings' };

export type AuthView = 'login' | 'signup' | 'forgot';

export type ReportCategory =
  | 'Discrimination'
  | 'Corruption'
  | 'Human Rights Violation'
  | 'Institutional Misconduct'
  | 'Access to Justice Barrier'
  | 'Community Safety';

export type ReportStatus = 'Submitted' | 'Under Review' | 'Action Taken' | 'Closed';

export type CommunityTopic =
  | 'Peacebuilding Activity'
  | 'Educational Discussion'
  | 'Community Initiative';

export type BookmarkItemType = 'sdg16' | 'peace' | 'justice';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  cityRegion?: string;
  bio?: string;
  emailUpdates: boolean;
  anonymousDefault: boolean;
  highContrast: boolean;
  language: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Bookmark {
  bookmarkId: string;
  userId: string;
  itemType: BookmarkItemType;
  title: string;
  createdAt?: unknown;
}

export interface InjusticeReport {
  reportId: string;
  reporterId: string;
  isAnonymous: boolean;
  category: ReportCategory;
  title: string;
  description: string;
  location: string;
  incidentDate: string;
  evidenceName: string;
  evidenceNotes: string;
  status: ReportStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CommunityPost {
  postId: string;
  authorId: string;
  authorName: string;
  topic: CommunityTopic;
  title: string;
  summary: string;
  location: string;
  eventDate: string;
  visibility: 'public';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CommunityComment {
  commentId: string;
  postId: string;
  authorId: string;
  authorName: string;
  body: string;
  createdAt?: unknown;
}

export interface CommunityRsvp {
  userId: string;
  postId: string;
  displayName: string;
  createdAt?: unknown;
}

export const FIELD_LIMITS = {
  idMax: 128,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  displayNameMax: 80,
  emailMax: 160,
  phoneMax: 32,
  cityRegionMax: 100,
  bioMax: 500,
  languageMax: 20,
  reportTitleMin: 4,
  reportTitleMax: 140,
  reportDescMin: 20,
  reportDescMax: 2500,
  reportLocationMax: 160,
  incidentDateMax: 32,
  evidenceNameMax: 180,
  evidenceNotesMax: 500,
  postTitleMin: 4,
  postTitleMax: 140,
  postSummaryMin: 10,
  postSummaryMax: 1200,
  postLocationMax: 120,
  eventDateMax: 40,
  commentMin: 2,
  commentMax: 600,
} as const;
