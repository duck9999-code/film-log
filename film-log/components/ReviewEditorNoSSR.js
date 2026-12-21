'use client';

import dynamic from 'next/dynamic';

const ReviewEditor = dynamic(() => import('@/components/ReviewEditor'), {
  ssr: false,
  loading: () => <p className="empty">감상 기록을 불러오는 중...</p>,
});

export default ReviewEditor;
