import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BrandMark } from '../BrandMark';

interface AdminLoginProps {
  needsSetup: boolean;
  envConfigured: boolean;
  onAuthenticated: (token: string, username: string, weakWarning: boolean) => void;
  onBackToSite: () => void;
}

export function AdminLogin({
  needsSetup,
  envConfigured,
  onAuthenticated,
  onBackToSite,
}: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both User ID and Password.');
      return;
    }

    if (needsSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const endpoint = needsSetup
        ? '/api/admin/auth/setup'
        : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Invalid User ID or Password. Please try again.');
        return;
      }
      onAuthenticated(
        data.token,
        data.username || username.trim(),
        Boolean(data.weakPasswordWarning)
      );
    } catch {
      setError('Unable to reach authentication server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-5 sm:p-8 bg-gradient-to-br from-[#04060E] via-[#0B112B] to-[#211245] overflow-hidden">
      {/* Subtle architectural aura */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.28) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-40 w-[560px] h-[560px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(78,42,160,0.45) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <button
          type="button"
          onClick={onBackToSite}
          className="inline-flex items-center gap-2 text-xs text-[#B7C0D4] hover:text-[#EBD07A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Public Website
        </button>

        {/* Glassmorphism Login Card */}
        <div className="animate-modal-in backdrop-blur-xl bg-[#090F24]/78 border border-[#D4AF37]/28 p-7 sm:p-9 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.9)] space-y-7">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 bg-[#05070F]/70 flex items-center justify-center">
              <BrandMark className="w-10 h-10" />
            </div>
            <div>
              <p className="text-[11px] font-mono tracking-[0.2em] text-[#EBD07A]">
                {needsSetup ? 'Initial Setup' : 'Authorized Access'}
              </p>
              <h1 className="font-display text-2xl sm:text-[26px] text-[#F8F6F0] mt-1 tracking-wide">
                {needsSetup ? 'Create Admin Account' : 'Admin Portal'}
              </h1>
              <p className="text-xs text-[#A7B0C4] mt-1">
                Science City Kolkata · Content Management System
              </p>
            </div>
          </div>

          {needsSetup && (
            <div className="flex items-start gap-2.5 p-3.5 bg-[#201442]/65 border border-[#D4AF37]/30 text-xs text-[#DCE0EC] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#EBD07A] shrink-0 mt-0.5" />
              <span>
                First-run setup: create your administrator ID and password to
                lock and protect this CMS. Use a strong password before live
                publication.
              </span>
            </div>
          )}

          {!needsSetup && envConfigured && (
            <div className="flex items-start gap-2.5 p-3 bg-[#101A36]/75 border border-white/12 text-[11px] text-[#B7C0D4] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#EBD07A] shrink-0 mt-0.5" />
              <span>
                Credentials are verified securely on the server via environment
                configuration.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="admin-user"
                className="block text-xs font-medium text-[#C8CFE0]"
              >
                User ID / Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8E98B0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-user"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter User ID"
                  className="w-full pl-10 pr-4 py-3 text-sm bg-[#060A18]/90 border border-white/15 text-[#F5F3EE] placeholder:text-[#66708A] focus:border-[#D4AF37] outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-pass"
                className="block text-xs font-medium text-[#C8CFE0]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8E98B0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-pass"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full pl-10 pr-11 py-3 text-sm bg-[#060A18]/90 border border-white/15 text-[#F5F3EE] placeholder:text-[#66708A] focus:border-[#D4AF37] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9AA4BC] hover:text-[#EBD07A] p-1 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {needsSetup && (
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-pass-confirm"
                  className="block text-xs font-medium text-[#C8CFE0]"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8E98B0] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-pass-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter Password"
                    className="w-full pl-10 pr-4 py-3 text-sm bg-[#060A18]/90 border border-white/15 text-[#F5F3EE] placeholder:text-[#66708A] focus:border-[#D4AF37] outline-none"
                  />
                </div>
              </div>
            )}

            {error && (
              <div
                className="flex items-start gap-2 p-3 bg-[#3A1622]/70 border border-[#E06C75]/45 text-xs text-[#FFD2D6]"
                role="alert"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 text-xs font-semibold tracking-[0.1em] text-[#060811] bg-gradient-to-r from-[#C89F2D] via-[#EBD07A] to-[#C89F2D] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? 'Verifying...'
                : needsSetup
                  ? 'Save Admin Account & Sign In'
                  : 'Sign In to Admin Panel'}
            </button>
          </form>

          <p className="text-[11px] text-center text-[#8E98B0] leading-relaxed">
            Protected with server-side salted scrypt hashing and expiring
            session tokens.
          </p>
        </div>
      </div>
    </div>
  );
}
