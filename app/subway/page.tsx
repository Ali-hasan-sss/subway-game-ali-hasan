'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

const SubwayGame = dynamic(() => import('@/components/subway/SubwayGame'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-b from-sky-400 to-sky-200">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-white mx-auto mb-4"></div>
        <p className="text-white text-2xl font-bold">Loading Subway Game...</p>
      </div>
    </div>
  ),
});

export default function SubwayPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SubwayGame />
    </Suspense>
  );
}
