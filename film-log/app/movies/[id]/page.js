import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import movies, { genres } from '@/data/movies';
import { getMovie } from '@/lib/movies';
import ReviewEditor from '@/components/ReviewEditorNoSSR';

export function generateStaticParams() {
  return movies.map((movie) => ({ id: String(movie.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);
  return { title: movie ? movie.title : '영화를 찾을 수 없음' };
}

async function MovieDetail({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);

  if (!movie) notFound();

  const genre = genres.find((item) => item.key === movie.genre);

  return (
    <>
      <section className="detail-panel">
        <span className={`genre-tag ${movie.genre}`}>{genre.label}</span>
        <h1>{movie.title}</h1>
        <p className="muted">{movie.director} 감독 · {movie.year}년</p>
        <p className="mood">{movie.mood}</p>
        <h2>작품 소개</h2>
        <p>{movie.description}</p>
      </section>
      <ReviewEditor id={movie.id} />
    </>
  );
}

export default function MovieDetailPage({ params }) {
  return (
    <>
      <Link className="back-link" href="/">← 영화 목록으로</Link>
      <Suspense fallback={<p className="empty">영화 정보를 불러오는 중...</p>}>
        <MovieDetail params={params} />
      </Suspense>
    </>
  );
}
