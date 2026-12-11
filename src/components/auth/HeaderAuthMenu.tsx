'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, BookMarked, LogOut, LogIn } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

interface HeaderAuthMenuProps {
  variant?: 'desktop' | 'mobile';
  onNavigate?: () => void;
  activePage?: string;
}

export default function HeaderAuthMenu({
  variant = 'desktop',
  onNavigate,
  activePage,
}: HeaderAuthMenuProps) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSignOut = async () => {
    setMenuOpen(false);
    await authClient.signOut();
    onNavigate?.();
    router.refresh();
  };

  if (variant === 'mobile') {
    if (isPending) {
      return <div className="h-10 rounded-lg bg-muted/60 animate-pulse" />;
    }

    if (!session?.user) {
      return (
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/sign-in"
            onClick={onNavigate}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </Link>
          <Link
            href="/sign-up"
            onClick={onNavigate}
            className="flex items-center justify-center px-3 py-2.5 rounded-lg border border-border bg-card text-primary text-xs font-semibold hover:bg-muted transition-colors"
          >
            <span>Register</span>
          </Link>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <Link
          href="/account"
          onClick={onNavigate}
          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
            activePage === 'account'
              ? 'bg-primary text-primary-foreground'
              : 'bg-primary/10 text-primary hover:bg-primary/15'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span className="truncate">My Library ({session.user.name || 'Member'})</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    );
  }

  // Desktop variant
  if (isPending) {
    return (
      <div className="hidden lg:block w-20 h-8 rounded-lg bg-muted/70 animate-pulse" />
    );
  }

  if (!session?.user) {
    return (
      <Link
        href="/sign-in"
        className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm whitespace-nowrap"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>Sign In</span>
      </Link>
    );
  }

  const firstName = (session.user.name || session.user.email || 'Member').split(' ')[0];

  return (
    <div ref={dropdownRef} className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-muted text-primary text-xs font-semibold transition-colors shadow-sm"
        aria-expanded={menuOpen}
        aria-haspopup="true"
      >
        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[11px] font-bold uppercase">
          {firstName.charAt(0)}
        </span>
        <span className="max-w-[90px] truncate">{firstName}</span>
      </button>

      {menuOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl p-1.5 z-50 space-y-1">
          <div className="px-3 py-1.5 border-b border-border/70">
            <p className="text-xs font-semibold text-primary truncate">{session.user.name}</p>
            <p className="text-[11px] text-muted-foreground truncate">{session.user.email}</p>
          </div>
          <Link
            href="/account"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-primary hover:bg-muted transition-colors"
          >
            <BookMarked className="w-3.5 h-3.5 text-tertiary" />
            <span>My Library & Notes</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
