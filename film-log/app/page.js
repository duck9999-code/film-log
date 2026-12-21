import { getMovies } from '@/lib/movies';
import MovieBoard from '@/components/MovieBoardNoSSR';

export default async function Home() {
  const movies = await getMovies();

  return (
    <>
      <section className="hero">
        <span className="eyebrow">MY MOVIE JOURNAL</span>
        <h1>나의 영화 기록장</h1>
        <p>보고 싶은 영화를 발견하고, 감상한 영화의 여운을 한 줄로 남겨 보세요.</p>
      </section>
      <MovieBoard movies={movies} />
    </>
  );
}
