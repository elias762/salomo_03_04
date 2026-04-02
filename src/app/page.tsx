'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MobileNav from '@/components/MobileNav';
import ProjectDetail from '@/components/ProjectDetail';

export default function Home() {
  const [current, setCurrent] = useState(0);

  return (
    <>
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar current={current} onSelect={setCurrent} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <MobileNav current={current} onSelect={setCurrent} />
          <ProjectDetail current={current} onNavigate={setCurrent} />
        </div>
      </div>
    </>
  );
}
