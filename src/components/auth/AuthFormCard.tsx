'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn, UserPlus, Mail, Lock, User, Loader2, AlertCircle } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

interface AuthFormCardProps {
  mode: 'sign-in' | 'sign-up';
  googleEnabled: boolean;
  redirectTo?: string;
}

function sanitizeRedirect(target?: string): string {
  if (!target || !target.startsWith('/') || target.startsWith('//')) {
    return '/account';
  }
  return target;
}

export default function AuthFormCard({ mode, googleEnabled, redirectTo }: AuthFormCardProps) {
  const router = useRouter();
  const safeRedirect = sanitizeRedirect(redirectTo);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isSignUp = mode === 'sign-up';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      if (isSignUp) {
        const res = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim(),
          password,
          callbackURL: safeRedirect,
        });
        if (res.error) {
          setErrorMsg(res.error.message || 'Could not create account. Please check your details.');
          setLoading(false);
          return;
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: safeRedirect,
        });
        if (res.error) {
          setErrorMsg(res.error.message || 'Invalid email or password.');
          setLoading(false);
          return;
        }
      }

      router.push(safeRedirect);
      router.refresh();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach authentication service. Please try again.'
      );
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setGoogleLoading(true);
    try {
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: safeRedirect,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google sign-in failed.');
      setGoogleLoading(false);
    }
  };

  const switchHref =
    redirectTo && redirectTo !== '/account'
      ? `${isSignUp ? '/sign-in' : '/sign-up'}?redirect=${encodeURIComponent(safeRedirect)}`
      : isSignUp
        ? '/sign-in'
        : '/sign-up';

  return (
    <div className="w-full max-w-md mx-auto bg-card border border-border rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center">
          {isSignUp ? <UserPlus className="w-6 h-6" /> : <LogIn className="w-6 h-6" />}
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-primary">
          {isSignUp ? 'Create Member Account' : 'Member Sign In'}
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          {isSignUp
            ? 'Save your favorite Bible lessons, videos, and personal study notes.'
            : 'Access your saved Bible library and study notes.'}
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-xs leading-relaxed"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignUp && (
          <div className="space-y-1.5">
            <label htmlFor="auth-name" className="block text-xs font-semibold text-primary">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="auth-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="auth-email" className="block text-xs font-semibold text-primary">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="member@example.com"
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="auth-password" className="block text-xs font-semibold text-primary">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
        </button>
      </form>

      {googleEnabled && (
        <>
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-border" />
            <span className="shrink-0 mx-3 text-[11px] uppercase tracking-wider text-muted-foreground">
              Or continue with
            </span>
            <div className="flex-grow border-t border-border" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading || googleLoading}
            className="w-full py-2.5 px-4 rounded-lg border border-border bg-card hover:bg-muted text-foreground font-medium text-sm flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60"
          >
            {googleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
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
            )}
            <span>Continue with Google</span>
          </button>
        </>
      )}

      <p className="text-center text-xs text-muted-foreground pt-2 border-t border-border">
        {isSignUp ? 'Already have an account? ' : "Don't have a member account yet? "}
        <Link href={switchHref} className="font-semibold text-primary hover:text-tertiary underline underline-offset-4">
          {isSignUp ? 'Sign In' : 'Create Account'}
        </Link>
      </p>
    </div>
  );
}
