'use client';

import dynamic from 'next/dynamic';

const MovieBoard = dynamic(() => import('@/components/MovieBoard'), {
  ssr: false,
  loading: () => <p className="empty">나의 영화 기록을 불러오는 중...</p>,
});

export default MovieBoard;
