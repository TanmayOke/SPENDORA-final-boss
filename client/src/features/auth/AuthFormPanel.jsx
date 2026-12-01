import { useState } from 'react';
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  Fingerprint,
} from 'lucide-react';

function getPasswordStrength(pwd = '') {
  if (!pwd) return { pct: 0, label: 'Empty', barClass: 'bg-outline', textClass: 'text-outline' };
  if (pwd.length < 6) {
    return { pct: 25, label: 'Weak', barClass: 'bg-rose', textClass: 'text-rose' };
  }
  if (pwd.length < 10) {
    return {
      pct: 60,
      label: 'Moderate',
      barClass: 'bg-amber',
      textClass: 'text-amber',
    };
  }
  return {
    pct: 100,
    label: 'Bank-Grade',
    barClass: 'bg-primary',
    textClass: 'text-primary',
  };
}

export default function AuthFormPanel({
  mode,
  onModeChange,
  loading,
  serverError,
  onSubmitAuth,
  onInfoToast,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [errors, setErrors] = useState({});

  const isRegister = mode === 'register';
  const strength = getPasswordStrength(password);

  const validate = () => {
    const next = {};
    if (isRegister && name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitAuth({
      mode,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      rememberDevice,
    });
  };

  const handleSwitchMode = (nextMode) => {
    setErrors({});
    onModeChange(nextMode);
  };

  return (
    <section className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-16 bg-surface-container-low relative">
      <div className="w-full max-w-md my-auto flex flex-col">
        {/* Segmented Tab Switcher */}
        <div
          role="tablist"
          aria-label="Authentication mode"
          className="p-1 rounded-xl bg-surface-container-lowest border border-white/[0.06] flex items-center mb-7 shadow-inner"
        >
          <button
            role="tab"
            aria-selected={!isRegister}
            type="button"
            onClick={() => handleSwitchMode('login')}
            className={`flex-1 py-2 text-center rounded-lg font-heading text-label-md transition-all ${
              !isRegister
                ? 'bg-surface-container text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Sign In
          </button>
          <button
            role="tab"
            aria-selected={isRegister}
            type="button"
            onClick={() => handleSwitchMode('register')}
            className={`flex-1 py-2 text-center rounded-lg font-heading text-label-md transition-all ${
              isRegister
                ? 'bg-surface-container text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Heading */}
        <div className="mb-6">
          <h2 className="font-heading text-headline-lg-mobile sm:text-headline-lg text-on-surface tracking-tight font-bold">
            {isRegister ? 'Create your Wealth Account' : 'Welcome back to Spendora'}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-1.5">
            {isRegister
              ? 'Smart INR budgeting and Gemini insights in under a minute.'
              : 'Enter your credentials to access your financial telemetry.'}
          </p>
        </div>

        {/* SSO Buttons (Informational placeholder) */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => onInfoToast('Use email sign-in below for MVP authentication.')}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-container hover:bg-surface-bright border border-white/[0.06] text-on-surface font-heading text-label-md transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => onInfoToast('Use email sign-in below for MVP authentication.')}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-container hover:bg-surface-bright border border-white/[0.06] text-on-surface font-heading text-label-md transition-colors"
          >
            <Fingerprint className="w-4 h-4 text-primary" />
            <span>Demo Pass</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-full h-px bg-surface-container-highest" />
          <span className="absolute px-3 bg-surface-container-low font-body text-xs text-on-surface-variant uppercase tracking-wider">
            or continue with email
          </span>
        </div>

        {/* Auth Form */}
        {serverError && (
          <div
            role="alert"
            className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose/10 border border-rose/30 text-rose font-body text-xs"
          >
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {isRegister && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="auth-name" className="font-heading text-label-md text-on-surface">
                Full Name
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none" />
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav Mehta"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-body text-body-md placeholder:text-outline focus:outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20 transition"
                />
              </div>
              {errors.name && <p className="text-xs text-rose font-body">{errors.name}</p>}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="auth-email" className="font-heading text-label-md text-on-surface">
              Work or Primary Email
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none" />
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                placeholder="aarav@techcorp.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-body text-body-md placeholder:text-outline focus:outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20 transition"
              />
            </div>
            {errors.email && <p className="text-xs text-rose font-body">{errors.email}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="auth-password" className="font-heading text-label-md text-on-surface">
                Password
              </label>
              {!isRegister && (
                <button
                  type="button"
                  onClick={() =>
                    onInfoToast('Password reset will be supported via email recovery.')
                  }
                  className="font-heading text-label-sm text-primary hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <Lock className="w-4 h-4 text-on-surface-variant absolute left-3.5 pointer-events-none" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                aria-invalid={Boolean(errors.password)}
                className="w-full h-11 pl-10 pr-11 rounded-xl bg-surface-container-lowest border border-white/[0.08] text-on-surface font-body text-body-md placeholder:text-outline focus:outline-none focus:border-emerald focus:ring-2 focus:ring-emerald/20 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 p-1 text-on-surface-variant hover:text-on-surface rounded-md focus:outline-none focus:ring-2 focus:ring-emerald/40"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-rose font-body">{errors.password}</p>}

            {isRegister && (
              <div className="mt-1 space-y-1">
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${strength.barClass}`}
                    style={{ width: `${strength.pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-heading text-on-surface-variant">
                  <span>Security level</span>
                  <span className={`font-medium ${strength.textClass}`}>{strength.label}</span>
                </div>
              </div>
            )}
          </div>

          {!isRegister && (
            <label className="flex items-center gap-2.5 cursor-pointer pt-0.5">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
                className="w-4 h-4 rounded bg-surface-container-lowest accent-emerald cursor-pointer"
              />
              <span className="font-body text-xs text-on-surface-variant">
                Remember this device for 30 days
              </span>
            </label>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 mt-2 rounded-xl bg-primary-container hover:bg-emerald-bright text-on-primary-container font-heading text-label-md font-bold flex items-center justify-center gap-2 shadow-emerald-cta disabled:opacity-65 transition-all focus:outline-none focus:ring-2 focus:ring-emerald/60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isRegister ? 'Creating Account...' : 'Authenticating...'}</span>
              </>
            ) : (
              <>
                <span>{isRegister ? 'Create Spendora Account' : 'Sign In to Spendora'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Mode Switch Helper */}
        <div className="mt-4 pt-3 flex flex-col items-center">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleSwitchMode(isRegister ? 'login' : 'register')}
            className="inline-flex items-center gap-2 font-heading text-label-sm text-on-surface-variant hover:text-primary transition py-1"
          >
            <Fingerprint className="w-4 h-4" />
            <span>
              {isRegister
                ? 'Already have an account? Sign in'
                : 'New to Spendora? Create a free account'}
            </span>
          </button>
        </div>

        {/* Compliance Notice */}
        <div className="mt-6 text-center">
          <p className="font-body text-[11px] text-outline leading-relaxed">
            By continuing, you agree to Spendora&apos;s Terms of Service &amp; Privacy Policy.
            <br />
            Your financial ledger is private and scoped to your account.
          </p>
        </div>
      </div>
    </section>
  );
}
