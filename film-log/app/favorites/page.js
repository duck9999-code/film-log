import { getMovies } from '@/lib/movies';
import MovieBoard from '@/components/MovieBoardNoSSR';

export const metadata = { title: '나의 기록' };

export default async function Favorites() {
  const movies = await getMovies();

  return (
    <>
      <section className="hero">
        <h1>나의 기록</h1>
        <p>즐겨찾기, 감상 완료, 한 줄 감상을 남긴 영화만 모아 보세요.</p>
      </section>
      <MovieBoard movies={movies} onlyRecords />
    </>
  );
}
