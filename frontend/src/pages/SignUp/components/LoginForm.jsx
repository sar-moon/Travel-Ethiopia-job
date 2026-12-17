import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, Info } from 'lucide-react';
import { loginUserAccount } from '../../../services/authService.js';

export default function LoginForm({
  onAuthSuccess = undefined,
  onNavigateToSignUp = undefined,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginUserAccount({ email, password });
      if (res.ok && res.user) {
        if (onAuthSuccess) onAuthSuccess(res.user);
      } else {
        setErrorMsg(res.message || 'Unable to log in.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mot-form-card p-6 sm:p-8">
      <h2 className="mot-display text-xl font-bold text-slate-900">
        Log In to Your Portal Account
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Access your saved Ethiopian tourism provider profile and listings.
      </p>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 flex items-start gap-2.5"
        >
          <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor="login-email" className="mot-label">
            Official Email *
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className="mot-input"
            placeholder="name@tourism.et"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="login-password" className="mot-label">
            Password *
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              className="mot-input pr-10"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mot-btn-primary w-full mt-2"
        >
          <span>{submitting ? 'Logging In...' : 'Log In'}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-200 text-center text-sm text-slate-600">
        New to the portal?{' '}
        <button
          type="button"
          onClick={onNavigateToSignUp}
          className="font-semibold text-[#00897b] hover:underline cursor-pointer"
        >
          Create an Account
        </button>
      </div>
    </div>
  );
}
