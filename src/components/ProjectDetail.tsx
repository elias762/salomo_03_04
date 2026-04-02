'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { projects, prioConfig, type PriorityLevel } from '@/lib/projects';
import { usePriorities } from '@/lib/priority-context';

interface ProjectDetailProps {
  current: number;
  onNavigate: (index: number) => void;
}

const prioColorStyles: Record<PriorityLevel, { color: string; borderColor: string }> = {
  p1: { color: '#7db87d', borderColor: 'rgba(125,184,125,0.25)' },
  p2: { color: '#d4a843', borderColor: 'rgba(212,168,67,0.25)' },
  p3: { color: '#c8a96e', borderColor: 'rgba(200,169,110,0.25)' },
  p4: { color: '#c0695a', borderColor: 'rgba(192,105,90,0.25)' },
};

export default function ProjectDetail({ current, onNavigate }: ProjectDetailProps) {
  const { priorities, setPriority } = usePriorities();
  const p = projects[current];
  const prio = priorities[current];

  return (
    <main className="flex-1 overflow-y-auto px-5 py-8 md:px-13 md:py-10 pb-16">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {/* Category */}
          <div className="text-[11px] font-medium tracking-widest uppercase text-accent mb-2.5">
            {p.category}
          </div>

          {/* Title */}
          <h1 className="font-heading text-3xl md:text-[38px] font-semibold leading-tight text-text mb-4">
            {p.title}
          </h1>

          {/* Tagline */}
          <p className="font-heading text-base font-light text-muted leading-relaxed max-w-[600px] mb-9 border-l-2 border-accent pl-4 italic">
            {p.tagline}
          </p>

          {/* Value chips */}
          <div className="flex gap-3 mb-7 flex-wrap">
            {p.value.map(v => (
              <span
                key={v}
                className="bg-accent-dim2 border border-accent/20 rounded-md px-3.5 py-1.5 text-xs text-accent tracking-wide"
              >
                {v}
              </span>
            ))}
          </div>

          {/* Problem & Solution blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
            <div className="bg-surface border border-border rounded-[10px] p-5">
              <div className="text-[10px] font-medium tracking-widest uppercase text-muted mb-3">
                The Problem
              </div>
              <ul className="flex flex-col gap-1.5">
                {p.problem.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm font-light leading-normal text-text">
                    <span className="text-muted text-xs mt-0.5 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-surface border border-border rounded-[10px] p-5">
              <div className="text-[10px] font-medium tracking-widest uppercase text-muted mb-3">
                Our Solution
              </div>
              <ul className="flex flex-col gap-1.5">
                {p.solution.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-sm font-light leading-normal text-text">
                    <span className="text-accent text-xs mt-0.5 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Features block */}
          <div className="bg-surface border border-border rounded-[10px] p-5 mb-7">
            <div className="text-[10px] font-medium tracking-widest uppercase text-muted mb-3">
              What it includes
            </div>
            <ul className="flex flex-col gap-2">
              {p.features.map((f, i) => (
                <li key={i} className="flex gap-2.5 text-sm font-light leading-normal text-text">
                  <span className="text-accent text-xs mt-0.5 shrink-0">→</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Priority picker */}
          <div className="border-t border-border pt-7 mt-2">
            <div className="text-[11px] font-medium tracking-widest uppercase text-muted mb-3.5">
              Assign Priority
            </div>
            <div className="flex gap-2.5 flex-wrap">
              {(Object.keys(prioConfig) as PriorityLevel[]).map(level => {
                const cfg = prioConfig[level];
                const selected = prio === level;
                const styles = prioColorStyles[level];
                return (
                  <button
                    key={level}
                    onClick={() => setPriority(current, level)}
                    style={{ color: styles.color, borderColor: styles.borderColor }}
                    className={`prio-btn-${level} text-[13px] font-medium px-5 py-2.5 rounded-lg border bg-transparent transition-all tracking-wide cursor-pointer ${selected ? 'selected' : ''}`}
                  >
                    {level === 'p1' && selected ? '✓ ' : ''}{cfg.label}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={() => onNavigate(current - 1)}
                disabled={current === 0}
                className="text-[13px] font-medium bg-surface2 text-text border border-border-light px-5 py-2.5 rounded-lg cursor-pointer hover:bg-surface transition-all disabled:opacity-30 disabled:cursor-not-allowed tracking-wide"
              >
                ← Previous
              </button>
              <span className="text-[13px] text-muted">
                {current + 1} of {projects.length}
              </span>
              {current < projects.length - 1 ? (
                <button
                  onClick={() => onNavigate(current + 1)}
                  className="text-[13px] font-medium bg-surface2 text-text border border-border-light px-5 py-2.5 rounded-lg cursor-pointer hover:bg-surface transition-all tracking-wide"
                >
                  Next →
                </button>
              ) : (
                <a
                  href="/summary"
                  className="text-xs font-medium bg-accent-dim text-accent border border-accent/25 px-4 py-2.5 rounded-md hover:bg-accent/20 transition-colors tracking-wide"
                >
                  View Summary →
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
