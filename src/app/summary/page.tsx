'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { projects, type PriorityLevel } from '@/lib/projects';
import { usePriorities } from '@/lib/priority-context';

type GroupKey = PriorityLevel | 'none';
const groupOrder: GroupKey[] = ['p1', 'p2', 'p3', 'p4', 'none'];

const groupLabels: Record<GroupKey, string> = {
  p1: 'Build first',
  p2: 'Build soon',
  p3: 'Nice to have',
  p4: 'Not now',
  none: 'Not yet discussed',
};

const groupLabelColors: Record<GroupKey, string> = {
  p1: '#7db87d',
  p2: '#d4a843',
  p3: '#c8a96e',
  p4: '#c0695a',
  none: '#7a7870',
};

const groupBorderColors: Record<GroupKey, string> = {
  p1: 'rgba(125,184,125,0.35)',
  p2: 'rgba(212,168,67,0.35)',
  p3: 'rgba(200,169,110,0.35)',
  p4: 'rgba(192,105,90,0.35)',
  none: 'rgba(255,255,255,0.07)',
};

export default function SummaryPage() {
  const { priorities, setPriority, clearPriority, resetAll } = usePriorities();
  const [copied, setCopied] = useState(false);

  const groups = groupOrder.map(key => {
    const items = projects
      .map((p, i) => ({ ...p, idx: i }))
      .filter((_, i) => {
        if (key === 'none') return priorities[i] === null;
        return priorities[i] === key;
      });
    return { key, items };
  });

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;
    const destGroup = result.destination.droppableId as GroupKey;
    const projectIdx = parseInt(result.draggableId.replace('project-', ''), 10);
    if (destGroup === 'none') {
      clearPriority(projectIdx);
    } else if (priorities[projectIdx] !== destGroup) {
      setPriority(projectIdx, destGroup);
    }
  }

  function copyAsText() {
    const lines: string[] = ['Priority Summary — Friede Meeting', ''];
    for (const g of groups) {
      if (g.items.length === 0) continue;
      lines.push(groupLabels[g.key].toUpperCase());
      for (const item of g.items) {
        lines.push(`  ${item.idx + 1}. ${item.title} (${item.category})`);
      }
      lines.push('');
    }
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="h-full flex flex-col bg-bg">
      <header className="flex items-center justify-between px-5 md:px-7 py-4 border-b border-border shrink-0">
        <div className="flex items-baseline gap-3.5">
          <span className="font-heading text-lg font-semibold tracking-tight text-text">
            Project Overview
          </span>
          <span className="text-xs text-muted font-light tracking-widest uppercase hidden sm:inline">
            Strategy Session — Friede
          </span>
        </div>
        <Link
          href="/"
          className="text-xs font-medium bg-accent-dim text-accent border border-accent/25 px-4 py-1.5 rounded-md hover:bg-accent/20 transition-colors tracking-wide"
        >
          ← Back
        </Link>
      </header>

      <main className="flex-1 overflow-y-auto px-5 py-8 md:px-13 md:py-10">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-9">
          <div>
            <h1 className="font-heading text-3xl md:text-[34px] font-semibold text-text mb-2">
              Priority Summary
            </h1>
            <p className="text-sm text-muted font-light">
              Drag projects between groups to reprioritise
            </p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={copyAsText}
              className="text-xs font-medium bg-transparent text-muted border border-border-light px-4 py-1.5 rounded-md hover:text-text hover:border-white/20 transition-all tracking-wide cursor-pointer"
            >
              {copied ? '✓ Copied' : 'Copy as text'}
            </button>
            <button
              onClick={() => window.print()}
              className="text-xs font-medium bg-transparent text-muted border border-border-light px-4 py-1.5 rounded-md hover:text-text hover:border-white/20 transition-all tracking-wide cursor-pointer"
            >
              Print / Export
            </button>
            <button
              onClick={resetAll}
              className="text-xs font-medium bg-transparent text-prio-red border border-prio-red/25 px-4 py-1.5 rounded-md hover:bg-prio-red/10 transition-all tracking-wide cursor-pointer"
            >
              Reset session
            </button>
          </div>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          {groups.map(g => (
            <Droppable droppableId={g.key} key={g.key}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="mb-7 rounded-lg transition-colors"
                  style={{
                    background: snapshot.isDraggingOver ? 'rgba(200,169,110,0.04)' : 'transparent',
                    border: snapshot.isDraggingOver ? `1px dashed ${groupBorderColors[g.key]}` : '1px dashed transparent',
                    padding: '2px',
                  }}
                >
                  <div
                    className="text-[10px] font-medium tracking-[0.12em] uppercase mb-3 pb-2 border-b border-border"
                    style={{ color: groupLabelColors[g.key] }}
                  >
                    {groupLabels[g.key]}
                    <span className="ml-2 opacity-50">({g.items.length})</span>
                  </div>
                  {g.items.length === 0 && (
                    <div className="py-4 text-center text-xs text-muted/50 italic">
                      Drag projects here
                    </div>
                  )}
                  {g.items.map((item, i) => (
                    <Draggable
                      key={`project-${item.idx}`}
                      draggableId={`project-${item.idx}`}
                      index={i}
                    >
                      {(dragProvided, dragSnapshot) => (
                        <div
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                          className="flex items-center gap-3.5 py-2.5 border-b border-border last:border-b-0 rounded transition-colors"
                          style={{
                            ...dragProvided.draggableProps.style,
                            background: dragSnapshot.isDragging ? 'rgba(200,169,110,0.08)' : 'transparent',
                            cursor: 'grab',
                          }}
                        >
                          <span className="text-muted/40 text-[10px] select-none pl-1">⠿</span>
                          <span className="font-heading text-xs text-muted min-w-[20px]">
                            {item.idx + 1}
                          </span>
                          <span className="text-sm text-text flex-1">{item.title}</span>
                          <span className="text-[11px] text-muted hidden sm:inline">{item.category}</span>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </DragDropContext>
      </main>
    </div>
  );
}
