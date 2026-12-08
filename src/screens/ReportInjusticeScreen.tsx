import {
  CheckCircle2,
  FileText,
  Lock,
  Paperclip,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { createReport, updateSubmittedReport } from '../services/firestoreService';
import {
  FIELD_LIMITS,
  type InjusticeReport,
  type ReportCategory,
  type ScreenRoute,
  type UserProfile,
} from '../types/models';

interface ReportInjusticeScreenProps {
  uid: string;
  emailVerified: boolean;
  profile: UserProfile | null;
  editingReport: InjusticeReport | null;
  onClearEditing: () => void;
  onReportSaved: (report: InjusticeReport, isEdit: boolean) => void;
  onNavigate: (route: ScreenRoute) => void;
}

const CATEGORIES: ReportCategory[] = [
  'Discrimination',
  'Corruption',
  'Human Rights Violation',
  'Institutional Misconduct',
  'Access to Justice Barrier',
  'Community Safety',
];

export function ReportInjusticeScreen({
  uid,
  emailVerified,
  profile,
  editingReport,
  onClearEditing,
  onReportSaved,
  onNavigate,
}: ReportInjusticeScreenProps) {
  const [category, setCategory] = useState<ReportCategory>('Discrimination');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(profile?.anonymousDefault ?? false);
  const [evidenceName, setEvidenceName] = useState('');
  const [evidenceNotes, setEvidenceNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (editingReport) {
      setCategory(editingReport.category);
      setTitle(editingReport.title);
      setDescription(editingReport.description);
      setLocation(editingReport.location);
      setIncidentDate(editingReport.incidentDate);
      setIsAnonymous(editingReport.isAnonymous);
      setEvidenceName(editingReport.evidenceName);
      setEvidenceNotes(editingReport.evidenceNotes);
      setSubmittedRef(null);
      setErrorMsg('');
    } else {
      setIsAnonymous(profile?.anonymousDefault ?? false);
    }
  }, [editingReport, profile?.anonymousDefault]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const label = `${file.name} (${sizeKb} KB · ${file.type || 'document'})`.slice(
      0,
      FIELD_LIMITS.evidenceNameMax,
    );
    setEvidenceName(label);
  };

  const resetForm = () => {
    setCategory('Discrimination');
    setTitle('');
    setDescription('');
    setLocation('');
    setIncidentDate('');
    setIsAnonymous(profile?.anonymousDefault ?? false);
    setEvidenceName('');
    setEvidenceNotes('');
    onClearEditing();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!emailVerified) {
      setErrorMsg('Please verify your email address (see banner above) before submitting a report.');
      return;
    }

    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();

    if (trimmedTitle.length < FIELD_LIMITS.reportTitleMin) {
      setErrorMsg(
        `Please enter a brief headline of at least ${FIELD_LIMITS.reportTitleMin} characters.`,
      );
      return;
    }
    if (trimmedDesc.length < FIELD_LIMITS.reportDescMin) {
      setErrorMsg(
        `Please describe what happened in at least ${FIELD_LIMITS.reportDescMin} characters so reviewers have clear context.`,
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        isAnonymous,
        category,
        title: trimmedTitle,
        description: trimmedDesc,
        location: location.trim(),
        incidentDate: incidentDate.trim(),
        evidenceName: evidenceName.trim(),
        evidenceNotes: evidenceNotes.trim(),
      };

      if (editingReport) {
        await updateSubmittedReport(editingReport.reportId, payload);
        onReportSaved(
          {
            ...editingReport,
            ...payload,
          },
          true,
        );
        setSubmittedRef(editingReport.reportId);
        onClearEditing();
      } else {
        const created = await createReport(uid, payload);
        onReportSaved(created, false);
        setSubmittedRef(created.reportId);
        resetForm();
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit report.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 text-center shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-[#E5F0FA] text-[#00689D] flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[#0B2D52] mb-2">
          Report Securely Recorded
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          Thank you for speaking up. Your report is stored confidentially and accessible only to you and authorized reviewers.
        </p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 mb-6 text-left">
          <div className="text-xs text-slate-500">Reference ID</div>
          <div className="font-mono-tabular text-sm font-semibold text-slate-900 mt-0.5 break-all">
            {submittedRef}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'account' })}
            className="flex-1 min-h-[48px] px-5 rounded-xl bg-[#00689D] hover:bg-[#005582] text-white text-sm font-semibold transition-colors"
          >
            View My Reports
          </button>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="flex-1 min-h-[48px] px-5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2D52]">
            {editingReport ? 'Edit Submitted Report' : 'Report Injustice'}
          </h1>
          <p className="text-sm text-slate-600 jc-muted mt-1">
            Document discrimination, corruption, or human rights violations confidentially.
          </p>
        </div>
        {editingReport && (
          <button
            type="button"
            onClick={resetForm}
            className="min-h-[40px] px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 self-start"
          >
            Cancel Editing
          </button>
        )}
      </div>

      {/* Responsive 12-Column Grid: Single Column on Mobile/Tablet, 8/4 Split on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 jc-card bg-white rounded-3xl border border-slate-200 p-4 sm:p-7 space-y-6 shadow-sm"
        >
          {errorMsg && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {errorMsg}
            </div>
          )}

          {/* Category Selection */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-2">
              1. Category of Incident
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => {
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[#00689D] bg-[#E5F0FA] text-[#00689D] font-semibold'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="report-title" className="block text-xs font-semibold text-slate-700 mb-1.5">
              2. Summary Headline
            </label>
            <input
              id="report-title"
              type="text"
              maxLength={FIELD_LIMITS.reportTitleMax}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief factual title of the incident"
              className="w-full min-h-[46px] px-4 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00689D] focus:border-[#00689D]"
              required
            />
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="report-description" className="text-xs font-semibold text-slate-700">
                3. Detailed Description
              </label>
              <span className="font-mono-tabular text-[11px] text-slate-500">
                {description.length}/{FIELD_LIMITS.reportDescMax}
              </span>
            </div>
            <textarea
              id="report-description"
              rows={5}
              maxLength={FIELD_LIMITS.reportDescMax}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what happened, who or which institution was involved, and any witnesses or official responses..."
              className="w-full p-4 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00689D] focus:border-[#00689D] leading-relaxed"
              required
            />
          </div>

          {/* Location & Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="report-location" className="block text-xs font-semibold text-slate-700 mb-1.5">
                4. Location or Institution (Optional)
              </label>
              <input
                id="report-location"
                type="text"
                maxLength={FIELD_LIMITS.reportLocationMax}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, district, or public office"
                className="w-full min-h-[46px] px-4 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00689D]"
              />
            </div>

            <div>
              <label htmlFor="report-date" className="block text-xs font-semibold text-slate-700 mb-1.5">
                5. Incident Date (Optional)
              </label>
              <input
                id="report-date"
                type="date"
                value={incidentDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                className="w-full min-h-[46px] px-4 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00689D]"
              />
            </div>
          </div>

          {/* Optional Evidence Attachment */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-slate-800">
                  6. Evidence Attachment (Optional)
                </span>
                <span className="text-xs text-slate-500">
                  Attach a document, photo, or audio file reference (PDF, JPG, PNG, MP3).
                </span>
              </div>
              <label className="min-h-[42px] px-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800 inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto">
                <Paperclip className="w-3.5 h-3.5 text-[#00689D]" />
                Choose File
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.txt,.mp3"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            {evidenceName && (
              <div className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-[#00689D] shrink-0" />
                  <span className="truncate">{evidenceName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setEvidenceName('')}
                  aria-label="Remove attachment"
                  className="min-h-[32px] min-w-[32px] flex items-center justify-center text-slate-500 hover:text-red-600 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}

            <div>
              <label htmlFor="evidence-notes" className="block text-xs font-medium text-slate-600 mb-1">
                Evidence Context or Document Reference (Optional)
              </label>
              <input
                id="evidence-notes"
                type="text"
                maxLength={FIELD_LIMITS.evidenceNotesMax}
                value={evidenceNotes}
                onChange={(e) => setEvidenceNotes(e.target.value)}
                placeholder="e.g., Permit receipt #4821, timestamped photo"
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#00689D]"
              />
            </div>
          </div>

          {/* Anonymous Submission Toggle */}
          <label className="flex items-start gap-3 p-4 rounded-2xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#00689D] focus:ring-[#00689D]"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Keep my name hidden in case review summaries
              </span>
              <span className="block text-xs text-slate-600 mt-0.5">
                Your account still tracks case status privately, while your identity is marked confidential on review exports.
              </span>
            </div>
          </label>

          <button
            type="submit"
            disabled={submitting || !emailVerified}
            className="w-full min-h-[48px] px-6 rounded-xl bg-[#00689D] hover:bg-[#005582] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-55 shadow-sm"
          >
            <Send className="w-4 h-4" />
            {submitting
              ? 'Submitting...'
              : editingReport
                ? 'Save Report Changes'
                : 'Submit Confidential Report'}
          </button>
        </form>

        {/* Confidentiality & Guidance Sidebar (Stacks cleanly below on Mobile/Tablet, sticky on Desktop) */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-8">
          <div className="rounded-3xl bg-[#E5F0FA] border border-blue-100 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-[#00689D] font-display font-bold text-sm">
              <Lock className="w-4 h-4 shrink-0" />
              <span>Personal Information Protection</span>
            </div>
            <p className="text-xs text-[#0B2D52] leading-relaxed">
              Your submitted reports are isolated to your verified account and never visible to other community members.
            </p>
            <p className="text-xs text-[#0B2D52] leading-relaxed">
              If you are in immediate physical danger, please contact local emergency services before filing an online report.
            </p>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-[#0B2D52] font-display font-bold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#00689D] shrink-0" />
              <span>Tips for Factual Reporting</span>
            </div>
            <ul className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <li>• Focus on exact dates, locations, and public office or service names.</li>
              <li>• Keep copies of official receipts or written notices safely stored.</li>
              <li>• You can edit or withdraw any report while its status is &ldquo;Submitted&rdquo;.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
