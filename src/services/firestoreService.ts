import type { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  type Bookmark,
  type BookmarkItemType,
  type CommunityComment,
  type CommunityPost,
  type CommunityTopic,
  FIELD_LIMITS,
  type InjusticeReport,
  type ReportCategory,
  type UserProfile,
} from '../types/models';

export function makeSafeId(prefix: string): string {
  const random = Math.random().toString(36).slice(2, 8);
  const stamp = Date.now().toString(36);
  return `${prefix}_${stamp}_${random}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, FIELD_LIMITS.idMax);
}

function clampString(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export async function ensureUserProfile(user: User): Promise<UserProfile | null> {
  if (!user.uid || !user.emailVerified) {
    return null;
  }
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const fallbackName = user.email ? user.email.split('@')[0] : 'Civic Member';
    const newProfile: UserProfile = {
      uid: user.uid,
      displayName: clampString(user.displayName || fallbackName, FIELD_LIMITS.displayNameMax) || 'Civic Member',
      email: clampString(user.email || 'member@justiceconnect.org', FIELD_LIMITS.emailMax),
      phone: '',
      cityRegion: '',
      bio: '',
      emailUpdates: true,
      anonymousDefault: false,
      highContrast: false,
      language: 'English',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, newProfile);
    const createdSnap = await getDoc(ref);
    return (createdSnap.exists() ? createdSnap.data() : newProfile) as UserProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'displayName'
      | 'phone'
      | 'cityRegion'
      | 'bio'
      | 'emailUpdates'
      | 'anonymousDefault'
      | 'highContrast'
      | 'language'
    >
  >,
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (updates.displayName !== undefined) {
      payload.displayName =
        clampString(updates.displayName, FIELD_LIMITS.displayNameMax) || 'Civic Member';
    }
    if (updates.phone !== undefined) {
      payload.phone = clampString(updates.phone, FIELD_LIMITS.phoneMax);
    }
    if (updates.cityRegion !== undefined) {
      payload.cityRegion = clampString(updates.cityRegion, FIELD_LIMITS.cityRegionMax);
    }
    if (updates.bio !== undefined) {
      payload.bio = clampString(updates.bio, FIELD_LIMITS.bioMax);
    }
    if (updates.emailUpdates !== undefined) {
      payload.emailUpdates = Boolean(updates.emailUpdates);
    }
    if (updates.anonymousDefault !== undefined) {
      payload.anonymousDefault = Boolean(updates.anonymousDefault);
    }
    if (updates.highContrast !== undefined) {
      payload.highContrast = Boolean(updates.highContrast);
    }
    if (updates.language !== undefined) {
      payload.language = clampString(updates.language, FIELD_LIMITS.languageMax) || 'English';
    }
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listBookmarks(uid: string): Promise<Bookmark[]> {
  const path = `users/${uid}/bookmarks`;
  try {
    const q = query(
      collection(db, 'users', uid, 'bookmarks'),
      where('userId', '==', uid),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as Bookmark);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addBookmark(
  uid: string,
  bookmarkId: string,
  itemType: BookmarkItemType,
  title: string,
): Promise<Bookmark> {
  const safeBookmarkId = bookmarkId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, FIELD_LIMITS.idMax);
  const path = `users/${uid}/bookmarks/${safeBookmarkId}`;
  try {
    const payload: Bookmark = {
      bookmarkId: safeBookmarkId,
      userId: uid,
      itemType,
      title: clampString(title, 140),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'users', uid, 'bookmarks', safeBookmarkId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeBookmark(uid: string, bookmarkId: string): Promise<void> {
  const safeBookmarkId = bookmarkId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, FIELD_LIMITS.idMax);
  const path = `users/${uid}/bookmarks/${safeBookmarkId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', safeBookmarkId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

function toMillis(ts: unknown): number {
  if (!ts || typeof ts !== 'object') return 0;
  const maybe = ts as { toMillis?: () => number; seconds?: number };
  if (typeof maybe.toMillis === 'function') return maybe.toMillis();
  if (typeof maybe.seconds === 'number') return maybe.seconds * 1000;
  return 0;
}

export async function listMyReports(uid: string): Promise<InjusticeReport[]> {
  const path = 'reports';
  try {
    const q = query(
      collection(db, 'reports'),
      where('reporterId', '==', uid),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as InjusticeReport)
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface CreateReportInput {
  isAnonymous: boolean;
  category: ReportCategory;
  title: string;
  description: string;
  location: string;
  incidentDate: string;
  evidenceName: string;
  evidenceNotes: string;
}

export async function createReport(uid: string, input: CreateReportInput): Promise<InjusticeReport> {
  const reportId = makeSafeId('rep');
  const path = `reports/${reportId}`;
  try {
    const payload: InjusticeReport = {
      reportId,
      reporterId: uid,
      isAnonymous: Boolean(input.isAnonymous),
      category: input.category,
      title: clampString(input.title, FIELD_LIMITS.reportTitleMax),
      description: clampString(input.description, FIELD_LIMITS.reportDescMax),
      location: clampString(input.location, FIELD_LIMITS.reportLocationMax),
      incidentDate: clampString(input.incidentDate, FIELD_LIMITS.incidentDateMax),
      evidenceName: clampString(input.evidenceName, FIELD_LIMITS.evidenceNameMax),
      evidenceNotes: clampString(input.evidenceNotes, FIELD_LIMITS.evidenceNotesMax),
      status: 'Submitted',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'reports', reportId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateSubmittedReport(
  reportId: string,
  input: CreateReportInput,
): Promise<void> {
  const path = `reports/${reportId}`;
  try {
    await updateDoc(doc(db, 'reports', reportId), {
      isAnonymous: Boolean(input.isAnonymous),
      category: input.category,
      title: clampString(input.title, FIELD_LIMITS.reportTitleMax),
      description: clampString(input.description, FIELD_LIMITS.reportDescMax),
      location: clampString(input.location, FIELD_LIMITS.reportLocationMax),
      incidentDate: clampString(input.incidentDate, FIELD_LIMITS.incidentDateMax),
      evidenceName: clampString(input.evidenceName, FIELD_LIMITS.evidenceNameMax),
      evidenceNotes: clampString(input.evidenceNotes, FIELD_LIMITS.evidenceNotesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteReport(reportId: string): Promise<void> {
  const path = `reports/${reportId}`;
  try {
    await deleteDoc(doc(db, 'reports', reportId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listCommunityPosts(): Promise<CommunityPost[]> {
  const path = 'communityPosts';
  try {
    const q = query(
      collection(db, 'communityPosts'),
      where('visibility', '==', 'public'),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as CommunityPost)
      .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export interface CreateCommunityPostInput {
  topic: CommunityTopic;
  title: string;
  summary: string;
  location: string;
  eventDate: string;
}

export async function createCommunityPost(
  uid: string,
  authorName: string,
  input: CreateCommunityPostInput,
): Promise<CommunityPost> {
  const postId = makeSafeId('post');
  const path = `communityPosts/${postId}`;
  try {
    const payload: CommunityPost = {
      postId,
      authorId: uid,
      authorName: clampString(authorName || 'Civic Member', FIELD_LIMITS.displayNameMax),
      topic: input.topic,
      title: clampString(input.title, FIELD_LIMITS.postTitleMax),
      summary: clampString(input.summary, FIELD_LIMITS.postSummaryMax),
      location: clampString(input.location, FIELD_LIMITS.postLocationMax),
      eventDate: clampString(input.eventDate, FIELD_LIMITS.eventDateMax),
      visibility: 'public',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'communityPosts', postId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCommunityPost(postId: string): Promise<void> {
  const path = `communityPosts/${postId}`;
  try {
    await deleteDoc(doc(db, 'communityPosts', postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listPostComments(postId: string): Promise<CommunityComment[]> {
  const path = `communityPosts/${postId}/comments`;
  try {
    const q = query(
      collection(db, 'communityPosts', postId, 'comments'),
      where('postId', '==', postId),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as CommunityComment)
      .sort((a, b) => toMillis(a.createdAt) - toMillis(b.createdAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addPostComment(
  postId: string,
  uid: string,
  authorName: string,
  body: string,
): Promise<CommunityComment> {
  const commentId = makeSafeId('cmt');
  const path = `communityPosts/${postId}/comments/${commentId}`;
  try {
    const payload: CommunityComment = {
      commentId,
      postId,
      authorId: uid,
      authorName: clampString(authorName || 'Civic Member', FIELD_LIMITS.displayNameMax),
      body: clampString(body, FIELD_LIMITS.commentMax),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'communityPosts', postId, 'comments', commentId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function getMyRsvpStatus(postId: string, uid: string): Promise<boolean> {
  const path = `communityPosts/${postId}/rsvps/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'communityPosts', postId, 'rsvps', uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function togglePostRsvp(
  postId: string,
  uid: string,
  displayName: string,
  currentlyJoined: boolean,
): Promise<boolean> {
  const path = `communityPosts/${postId}/rsvps/${uid}`;
  try {
    const ref = doc(db, 'communityPosts', postId, 'rsvps', uid);
    if (currentlyJoined) {
      await deleteDoc(ref);
      return false;
    }
    await setDoc(ref, {
      userId: uid,
      postId,
      displayName: clampString(displayName || 'Civic Member', FIELD_LIMITS.displayNameMax),
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
