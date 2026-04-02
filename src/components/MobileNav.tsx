'use client';

import { useState } from 'react';
import { projects, sidebarSections } from '@/lib/projects';
import { usePriorities } from '@/lib/priority-context';

interface MobileNavProps {
  current: number;
  onSelect: (index: number) => void;
}

const dotColorMap: Record<string, string> = {
  p1: 'bg-prio-green',
  p2: 'bg-prio-yellow',
  p3: 'bg-accent',
  p4: 'bg-prio-red',
};

export default function MobileNav({ current, onSelect }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const { priorities } = usePriorities();

  return (
    <div className="md:hidden border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3 text-sm text-text cursor-pointer"
      >
        <span>
          <span className="text-muted mr-2">{current + 1}.</span>
          {projects[current].title}
        </span>
        <span className="text-muted text-xs">{open ? '▲' : '▼'}</span>
      </button>
      {open && (
        <div className="border-t border-border max-h-[50vh] overflow-y-auto pb-2">
          {sidebarSections.map((section, si) => (
            <div key={section.label}>
              {si > 0 && <div className="h-px bg-border my-1" />}
              <div className="text-[10px] font-medium tracking-widest uppercase text-muted px-5 pt-2 pb-1">
                {section.label}
              </div>
              {section.indices.map(idx => {
                const prio = priorities[idx];
                return (
                  <button
                    key={idx}
                    onClick={() => { onSelect(idx); setOpen(false); }}
                    className={`w-full flex items-center gap-2.5 px-5 py-2 text-left text-sm cursor-pointer ${
                      idx === current ? 'text-accent bg-accent-dim2' : 'text-text'
                    }`}
                  >
                    <span className="text-muted text-xs min-w-[16px]">{idx + 1}</span>
                    <span className="flex-1">{projects[idx].title}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${prio ? dotColorMap[prio] : 'bg-prio-gray'}`} />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
