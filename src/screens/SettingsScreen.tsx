import { sendPasswordResetEmail } from 'firebase/auth';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  Eye,
  Globe,
  KeyRound,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { auth } from '../firebase';
import { updateUserProfile } from '../services/firestoreService';
import type { ScreenRoute, UserProfile } from '../types/models';

interface SettingsScreenProps {
  uid: string;
  email: string;
  emailVerified: boolean;
  profile: UserProfile | null;
  onProfileUpdated: (updates: Partial<UserProfile>) => void;
  onNavigate: (route: ScreenRoute) => void;
  onLogout: () => Promise<void>;
}

const LANGUAGES = ['English', 'French', 'Spanish'] as const;

export function SettingsScreen({
  uid,
  email,
  emailVerified,
  profile,
  onProfileUpdated,
  onNavigate,
  onLogout,
}: SettingsScreenProps) {
  const [savingKey, setSavingKey] = useState('');
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleToggleSetting = async (
    key: 'emailUpdates' | 'anonymousDefault' | 'highContrast',
    nextVal: boolean,
  ) => {
    if (!emailVerified) {
      setErrorMsg('Please verify your email address before saving settings.');
      return;
    }
    setSavingKey(key);
    setErrorMsg('');
    setFeedback('');
    try {
      await updateUserProfile(uid, { [key]: nextVal });
      onProfileUpdated({ [key]: nextVal });
      setFeedback('Preference saved.');
      window.setTimeout(() => setFeedback(''), 2000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update setting.');
    } finally {
      setSavingKey('');
    }
  };

  const handleLanguageChange = async (language: string) => {
    if (!emailVerified) {
      setErrorMsg('Please verify your email address before saving settings.');
      return;
    }
    setSavingKey('language');
    setErrorMsg('');
    try {
      await updateUserProfile(uid, { language });
      onProfileUpdated({ language });
      setFeedback(`Language preference set to ${language}.`);
      window.setTimeout(() => setFeedback(''), 2000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not update language.');
    } finally {
      setSavingKey('');
    }
  };

  const handleSendPasswordReset = async () => {
    setErrorMsg('');
    setFeedback('');
    try {
      await sendPasswordResetEmail(auth, email);
      setFeedback(`Password reset instructions sent to ${email}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send reset email.');
    }
  };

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

      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2D52]">
          Settings & Privacy
        </h1>
        <p className="text-sm text-slate-600 jc-muted mt-1">
          Control how your personal information, notifications, and accessibility preferences behave.
        </p>
      </div>

      {feedback && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          {feedback}
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Privacy & Reporting Preferences */}
        <section className="lg:col-span-7 min-w-0 jc-card bg-white rounded-3xl border border-slate-200 divide-y divide-slate-100">
          <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <ShieldCheck className="w-5 h-5 text-[#00689D] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-[#0B2D52]">
                  Anonymous Reporting by Default
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pre-select identity redaction whenever you open the Report Injustice form.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(profile?.anonymousDefault)}
              disabled={savingKey === 'anonymousDefault'}
              onClick={() =>
                handleToggleSetting('anonymousDefault', !profile?.anonymousDefault)
              }
              className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
                profile?.anonymousDefault ? 'bg-[#00689D]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  profile?.anonymousDefault ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <Bell className="w-5 h-5 text-[#00689D] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-[#0B2D52]">
                  Report Status Email Updates
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Receive notifications when your submitted reports move to review or resolution.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile?.emailUpdates ?? true}
              disabled={savingKey === 'emailUpdates'}
              onClick={() =>
                handleToggleSetting('emailUpdates', !(profile?.emailUpdates ?? true))
              }
              className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
                (profile?.emailUpdates ?? true) ? 'bg-[#00689D]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  (profile?.emailUpdates ?? true) ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <Eye className="w-5 h-5 text-[#00689D] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-[#0B2D52]">
                  High-Contrast Accessibility Mode
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Strengthen border and text contrast across cards, forms, and navigation.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(profile?.highContrast)}
              disabled={savingKey === 'highContrast'}
              onClick={() => handleToggleSetting('highContrast', !profile?.highContrast)}
              className={`w-12 h-7 rounded-full transition-colors p-1 shrink-0 ${
                profile?.highContrast ? 'bg-[#00689D]' : 'bg-slate-300'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  profile?.highContrast ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <Globe className="w-5 h-5 text-[#00689D] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-semibold text-[#0B2D52]">
                  Preferred Language
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Saved to your account profile for civic outreach correspondence.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start sm:self-auto max-w-full">
              {LANGUAGES.map((lang) => {
                const active = (profile?.language || 'English') === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    disabled={savingKey === 'language'}
                    onClick={() => handleLanguageChange(lang)}
                    className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors ${
                      active ? 'bg-white text-[#00689D] shadow-sm' : 'text-slate-600 hover:text-[#0B2D52]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Account Security Actions */}
        <section className="lg:col-span-5 min-w-0 jc-card bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B2D52]">Account Security</h2>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0B2D52]">Password Management</div>
              <div className="text-xs text-slate-500 break-all">
                Send a password reset link to {email}
              </div>
            </div>
            <button
              type="button"
              onClick={handleSendPasswordReset}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 hover:bg-[#E5F0FA] text-xs font-semibold text-[#0B2D52] inline-flex items-center gap-1.5 self-start shrink-0"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#00689D]" />
              Send Password Reset
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#0B2D52]">Sign Out</div>
              <div className="text-xs text-slate-500">
                End your active session on this device.
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="min-h-[42px] px-4 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold inline-flex items-center gap-1.5 self-start shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
