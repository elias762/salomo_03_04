'use client';

import Link from 'next/link';
import { usePriorities } from '@/lib/priority-context';

export default function Header() {
  const { count } = usePriorities();

  return (
    <header className="flex items-center justify-between px-5 md:px-7 py-4 border-b border-border shrink-0">
      <div className="flex items-baseline gap-3.5">
        <span className="font-heading text-lg font-semibold tracking-tight text-text">
          Project Overview
        </span>
        <span className="text-xs text-muted font-light tracking-widest uppercase hidden sm:inline">
          Strategy Session — Friede
        </span>
      </div>
      <div className="flex gap-2.5 items-center">
        <span className="text-xs text-muted">{count} / 9 prioritised</span>
        <Link
          href="/summary"
          className="text-xs font-medium bg-accent-dim text-accent border border-accent/25 px-4 py-1.5 rounded-md hover:bg-accent/20 transition-colors tracking-wide"
        >
          View Summary →
        </Link>
      </div>
    </header>
  );
}
