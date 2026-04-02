'use client';

import { projects, sidebarSections } from '@/lib/projects';
import { usePriorities } from '@/lib/priority-context';

interface SidebarProps {
  current: number;
  onSelect: (index: number) => void;
}

const dotColorMap: Record<string, string> = {
  p1: 'bg-prio-green',
  p2: 'bg-prio-yellow',
  p3: 'bg-accent',
  p4: 'bg-prio-red',
};

export default function Sidebar({ current, onSelect }: SidebarProps) {
  const { priorities } = usePriorities();

  return (
    <nav className="hidden md:block w-[260px] shrink-0 border-r border-border overflow-y-auto py-4">
      {sidebarSections.map((section, si) => (
        <div key={section.label}>
          {si > 0 && <div className="h-px bg-border my-2" />}
          <div className="text-[10px] font-medium tracking-widest uppercase text-muted px-5 pt-2.5 pb-1.5">
            {section.label}
          </div>
          {section.indices.map(idx => {
            const isActive = idx === current;
            const prio = priorities[idx];
            return (
              <button
                key={idx}
                onClick={() => onSelect(idx)}
                className={`w-full flex items-start gap-2.5 px-5 py-2.5 border-l-2 transition-all text-left ${
                  isActive
                    ? 'bg-accent-dim2 border-l-accent'
                    : 'border-l-transparent hover:bg-surface'
                }`}
              >
                <span className={`font-heading text-xs min-w-[16px] pt-px ${isActive ? 'text-accent' : 'text-muted'}`}>
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <div className={`text-[13px] leading-snug ${isActive ? 'text-accent' : 'text-text'}`}>
                    {projects[idx].title}
                  </div>
                  <div
                    className={`w-1.5 h-1.5 rounded-full mt-1.5 ${
                      prio ? dotColorMap[prio] : 'bg-prio-gray'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
