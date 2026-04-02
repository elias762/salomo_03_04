'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { type PriorityLevel } from './projects';

const STORAGE_KEY = 'friede-meeting-priorities';

interface PriorityContextType {
  priorities: (PriorityLevel | null)[];
  setPriority: (index: number, level: PriorityLevel) => void;
  clearPriority: (index: number) => void;
  resetAll: () => void;
  count: number;
}

const PriorityContext = createContext<PriorityContextType | null>(null);

function loadPriorities(): (PriorityLevel | null)[] {
  if (typeof window === 'undefined') return new Array(9).fill(null);
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length === 9) return parsed;
    }
  } catch {}
  return new Array(9).fill(null);
}

export function PriorityProvider({ children }: { children: ReactNode }) {
  const [priorities, setPriorities] = useState<(PriorityLevel | null)[]>(() => loadPriorities());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(priorities));
  }, [priorities]);

  const setPriority = useCallback((index: number, level: PriorityLevel) => {
    setPriorities(prev => {
      const next = [...prev];
      next[index] = prev[index] === level ? null : level;
      return next;
    });
  }, []);

  const clearPriority = useCallback((index: number) => {
    setPriorities(prev => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setPriorities(new Array(9).fill(null));
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const count = priorities.filter(p => p !== null).length;

  return (
    <PriorityContext value={{ priorities, setPriority, clearPriority, resetAll, count }}>
      {children}
    </PriorityContext>
  );
}

export function usePriorities() {
  const ctx = useContext(PriorityContext);
  if (!ctx) throw new Error('usePriorities must be used within PriorityProvider');
  return ctx;
}
