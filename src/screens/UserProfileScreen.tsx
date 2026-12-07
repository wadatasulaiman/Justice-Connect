import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  FileText,
  MapPin,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { deleteReport, updateUserProfile } from '../services/firestoreService';
import {
  FIELD_LIMITS,
  type InjusticeReport,
  type ScreenRoute,
  type UserProfile,
} from '../types/models';

interface UserProfileScreenProps {
  uid: string;
  email: string;
  emailVerified: boolean;
  profile: UserProfile | null;
  reports: InjusticeReport[];
  reportsLoading: boolean;
  onProfileUpdated: (updated: Partial<UserProfile>) => void;
  onEditReport: (report: InjusticeReport) => void;
  onReportDeleted: (reportId: string) => void;
  onNavigate: (route: ScreenRoute) => void;
}

export function UserProfileScreen({
  uid,
  email,
  emailVerified,
  profile,
  reports,
  reportsLoading,
  onProfileUpdated,
  onEditReport,
  onReportDeleted,
  onNavigate,
}: UserProfileScreenProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [cityRegion, setCityRegion] = useState(profile?.cityRegion || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [bio, setBio] = useState(profile?.bio || '');

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile?.displayName || '');
    setCityRegion(profile?.cityRegion || '');
    setPhone(profile?.phone || '');
    setBio(profile?.bio || '');
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVerified || !displayName.trim()) return;
    setSavingProfile(true);
    setProfileMsg('');
    try {
      const updates = {
        displayName: displayName.trim().slice(0, FIELD_LIMITS.displayNameMax),
        cityRegion: cityRegion.trim().slice(0, FIELD_LIMITS.cityRegionMax),
        phone: phone.trim().slice(0, FIELD_LIMITS.phoneMax),
        bio: bio.trim().slice(0, FIELD_LIMITS.bioMax),
      };
      await updateUserProfile(uid, updates);
      onProfileUpdated(updates);
      setEditingProfile(false);
      setProfileMsg('Profile saved securely.');
      window.setTimeout(() => setProfileMsg(''), 2500);
    } catch (err) {
      setProfileMsg(err instanceof Error ? err.message : 'Unable to save profile.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleConfirmDelete = async (reportId: string) => {
    setDeletingId(reportId);
    try {
      await deleteReport(reportId);
      onReportDeleted(reportId);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  const initials = (profile?.displayName || email || 'JC')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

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

      {/* Personal Information Card */}
      <section className="jc-card bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#00689D] text-white font-display text-xl font-bold flex items-center justify-center shrink-0">
              {initials || <UserIcon className="w-7 h-7" />}
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0B2D52] truncate">
                {profile?.displayName || 'Civic Member'}
              </h1>
              <div className="text-xs sm:text-sm text-slate-600 jc-muted truncate">{email}</div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1">
                <span>{emailVerified ? 'Verified Account' : 'Verification Pending'}</span>
                {profile?.cityRegion && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {profile.cityRegion}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!emailVerified}
            onClick={() => setEditingProfile((v) => !v)}
            className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-[#0B2D52] inline-flex items-center gap-1.5 disabled:opacity-50 self-start sm:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {editingProfile ? 'Cancel' : 'Edit Personal Info'}
          </button>
        </div>

        {profile?.bio && !editingProfile && (
          <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
            {profile.bio}
          </p>
        )}

        {profileMsg && (
          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-900 inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            {profileMsg}
          </div>
        )}

        {editingProfile && (
          <form onSubmit={handleSaveProfile} className="mt-5 pt-5 border-t border-slate-100 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Display Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  maxLength={FIELD_LIMITS.displayNameMax}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                  required
                />
              </div>
              <div>
                <label htmlFor="prof-region" className="block text-xs font-semibold text-slate-700 mb-1">
                  City / Region (Optional)
                </label>
                <input
                  id="prof-region"
                  type="text"
                  maxLength={FIELD_LIMITS.cityRegionMax}
                  value={cityRegion}
                  onChange={(e) => setCityRegion(e.target.value)}
                  placeholder="e.g., Metro District"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number (Private)
                </label>
                <input
                  id="prof-phone"
                  type="tel"
                  maxLength={FIELD_LIMITS.phoneMax}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Optional private contact"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                />
              </div>
              <div>
                <label htmlFor="prof-bio" className="block text-xs font-semibold text-slate-700 mb-1">
                  Civic Interests (Optional)
                </label>
                <input
                  id="prof-bio"
                  type="text"
                  maxLength={FIELD_LIMITS.bioMax}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Legal literacy, youth mediation"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="min-h-[44px] px-5 rounded-xl bg-[#00689D] hover:bg-[#005582] text-white text-sm font-semibold disabled:opacity-60"
            >
              {savingProfile ? 'Saving...' : 'Save Personal Info'}
            </button>
          </form>
        )}
      </section>

      {/* Submitted Reports Section */}
      <section className="jc-card bg-white rounded-3xl border border-slate-200 p-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B2D52]">
              My Submitted Reports ({reports.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Confidentially stored and visible only to your account
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'report' })}
            className="min-h-[40px] px-4 rounded-xl bg-[#00689D] hover:bg-[#005582] text-white text-xs font-semibold transition-colors"
          >
            New Report
          </button>
        </div>

        {reportsLoading ? (
          <div className="space-y-3" aria-busy="true">
            <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
            <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
          </div>
        ) : reports.length === 0 ? (
          <div className="py-8 text-center border border-dashed border-slate-200 rounded-2xl">
            <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">No reports filed</p>
            <p className="text-xs text-slate-500 mt-1">
              Reports you submit appear here with live status tracking.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {reports.map((report) => {
              const confirming = confirmDeleteId === report.reportId;
              return (
                <div key={report.reportId} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-semibold text-[#00689D]">{report.status}</span>
                        <span aria-hidden="true">·</span>
                        <span>{report.category}</span>
                        {report.isAnonymous && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Confidential Identity</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0B2D52]">
                        {report.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {report.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 mt-2">
                        <span className="font-mono-tabular">ID: {report.reportId}</span>
                        {report.location && <span>Location: {report.location}</span>}
                        {report.evidenceName && <span>Attachment: {report.evidenceName}</span>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {report.status === 'Submitted' && (
                        <button
                          type="button"
                          onClick={() => onEditReport(report)}
                          className="min-h-[38px] px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                        >
                          Edit
                        </button>
                      )}

                      {confirming ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={deletingId === report.reportId}
                            onClick={() => handleConfirmDelete(report.reportId)}
                            className="min-h-[38px] px-3 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
                          >
                            {deletingId === report.reportId ? 'Removing...' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[38px] px-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-600"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(report.reportId)}
                          aria-label={`Withdraw report ${report.title}`}
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
