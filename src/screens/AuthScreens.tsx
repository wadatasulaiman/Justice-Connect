import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { FlyingDoveEmblem } from '../components/BrandEmblem';
import { auth, googleProvider } from '../firebase';
import { ensureUserProfile } from '../services/firestoreService';
import type { AuthView } from '../types/models';

interface AuthScreensProps {
  initialView?: AuthView;
  onReplayOnboarding: () => void;
}

function mapAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email or password did not match our records.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try logging in instead.';
    case 'auth/weak-password':
      return 'Please choose a stronger password (at least 6 characters).';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment before trying again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before finishing.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in Firebase Console. Use "Continue with Google" below or enable Email/Password in Authentication → Sign-in method.';
    default:
      return err instanceof Error ? err.message : 'Authentication could not be completed.';
  }
}

export function AuthScreens({ initialView = 'login', onReplayOnboarding }: AuthScreensProps) {
  const [view, setView] = useState<AuthView>(initialView);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const switchView = (next: AuthView) => {
    setErrorMsg('');
    setSuccessMsg('');
    setView(next);
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(result.user);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMsg('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, trimmedEmail, password);
      if (cred.user.emailVerified) {
        await ensureUserProfile(cred.user);
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!trimmedEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
      await updateProfile(cred.user, { displayName: trimmedName.slice(0, 80) });
      await sendEmailVerification(cred.user);
      setSuccessMsg(
        'Account created. A verification link has been sent to your email so you can submit reports securely.',
      );
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Enter the email address associated with your account.');
      return;
    }

    setSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setSuccessMsg(`Password reset instructions have been sent to ${trimmedEmail}.`);
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#E9F1F8] flex items-center justify-center px-5 py-8 md:p-8">
      <div className="w-full max-w-sm md:max-w-3xl lg:max-w-4xl md:grid md:grid-cols-12 md:bg-white md:rounded-3xl md:shadow-lg md:overflow-hidden items-stretch">
        {/* Tablet/Desktop Left Blue Context Panel */}
        <aside className="hidden md:flex md:col-span-5 bg-gradient-to-br from-[#00689D] to-[#004A73] text-white p-8 flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
              <FlyingDoveEmblem className="w-10 h-9" tone="white" />
            </div>
            <h2 className="font-display text-2xl font-bold leading-snug mb-3">
              Justice Connect
            </h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              Promoting peace, justice, human rights, transparency, and civic participation under UN SDG 16.
            </p>
          </div>
          <div className="pt-6 border-t border-white/15 text-xs text-blue-100 space-y-2">
            <p>Your personal details and submitted reports remain strictly private.</p>
            <button
              type="button"
              onClick={onReplayOnboarding}
              className="font-semibold text-white underline underline-offset-4 hover:text-blue-100"
            >
              View SDG 16 Introduction
            </button>
          </div>
        </aside>

        {/* Form Column */}
        <div className="md:col-span-7 md:bg-[#E9F1F8]/60 md:p-8 lg:p-10 flex flex-col justify-center">
          <div className="w-full max-w-sm mx-auto">
            {view === 'forgot' && (
              <button
                type="button"
                onClick={() => switchView('login')}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#00689D] hover:underline mb-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Login
              </button>
            )}

            {/* Top Dove Emblem */}
            <div className="flex flex-col items-center text-center mb-7">
              <FlyingDoveEmblem className="w-24 h-20 md:w-20 md:h-18 mb-2" tone="blue" />
              <h1
                className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${
                  view === 'signup' ? 'text-[#0B2D52]' : 'text-slate-950'
                }`}
              >
                {view === 'login' && 'Welcome Back'}
                {view === 'signup' && 'Create Account'}
                {view === 'forgot' && 'Reset Password'}
              </h1>
              <p
                className={`text-sm sm:text-base font-medium mt-1 ${
                  view === 'signup' ? 'text-[#0B2D52]' : 'text-[#00689D]'
                }`}
              >
                {view === 'login' && 'Sign in to continue'}
                {view === 'signup' && 'Join the SDG 16 community'}
                {view === 'forgot' && 'Enter your email for a reset link'}
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 rounded-2xl border border-red-200 bg-white px-4 py-3 text-xs text-red-700 shadow-xs"
              >
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="mb-4 rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-xs text-emerald-900 flex items-start gap-2 shadow-xs"
              >
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-700" />
                <span>{successMsg}</span>
              </div>
            )}

            {view === 'login' && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-700 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoComplete="email"
                    aria-label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full min-h-[52px] pl-12 pr-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-700 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    aria-label="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => switchView('forgot')}
                    className="text-xs font-semibold text-[#00689D] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[52px] rounded-2xl bg-[#00689D] hover:bg-[#005582] text-white font-display text-lg font-medium transition-colors disabled:opacity-60 shadow-sm"
                >
                  {submitting ? 'Signing in...' : 'Login'}
                </button>

                <div className="flex items-center gap-4 py-1.5 text-sm text-slate-700">
                  <div className="h-px flex-1 bg-slate-400/60" />
                  <span>or</span>
                  <div className="h-px flex-1 bg-slate-400/60" />
                </div>

                <div className="text-center space-y-3">
                  <button
                    type="button"
                    onClick={() => switchView('signup')}
                    className="font-display text-lg font-bold text-[#00689D] hover:underline"
                  >
                    Create Account
                  </button>

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleGoogleSignIn}
                    className="w-full min-h-[48px] px-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-60"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                </div>
              </form>
            )}

            {view === 'signup' && (
              <form onSubmit={handleSignup} className="space-y-3.5">
                <div className="relative">
                  <User className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoComplete="name"
                    aria-label="Full Name"
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full min-h-[52px] pl-12 pr-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                </div>

                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoComplete="email"
                    aria-label="Email Address"
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full min-h-[52px] pl-12 pr-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    aria-label="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    className="w-full min-h-[52px] pl-12 pr-12 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[52px] rounded-2xl bg-[#00689D] hover:bg-[#005582] text-white font-display text-lg font-medium transition-colors disabled:opacity-60 shadow-sm mt-2"
                >
                  {submitting ? 'Creating account...' : 'Sign Up'}
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleGoogleSignIn}
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2.5 shadow-xs disabled:opacity-60"
                >
                  Continue with Google
                </button>

                <p className="text-center text-sm text-[#0B2D52] pt-1">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => switchView('login')}
                    className="font-bold text-[#00689D] hover:underline"
                  >
                    Login
                  </button>
                </p>
              </form>
            )}

            {view === 'forgot' && (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div className="relative">
                  <Mail className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    autoComplete="email"
                    aria-label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full min-h-[52px] pl-12 pr-4 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base shadow-xs focus:outline-none focus:ring-2 focus:ring-[#00689D]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[52px] rounded-2xl bg-[#00689D] hover:bg-[#005582] text-white font-display text-lg font-medium transition-colors disabled:opacity-60 shadow-sm"
                >
                  {submitting ? 'Sending link...' : 'Send Reset Link'}
                </button>
              </form>
            )}

            <div className="mt-5 text-center md:hidden">
              <button
                type="button"
                onClick={onReplayOnboarding}
                className="text-xs text-slate-500 hover:text-[#00689D] underline underline-offset-2"
              >
                View SDG 16 Introduction
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
