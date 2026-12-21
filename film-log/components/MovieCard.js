import Link from 'next/link';
import { genres } from '@/data/movies';
import MovieActions from '@/components/MovieActions';

export default function MovieCard({ movie, record = {}, onChange }) {
  const genre = genres.find((item) => item.key === movie.genre);

  return (
    <article className="movie-card">
      <div className="movie-top">
        <span className={`genre-tag ${movie.genre}`}>{genre.label}</span>
        <span className="muted">{movie.year}</span>
      </div>
      <h3><Link href={`/movies/${movie.id}`}>{movie.title}</Link></h3>
      <p className="director">{movie.director} 감독</p>
      <p className="mood">{movie.mood}</p>
      {record.note && <p className="note-preview">“{record.note}”</p>}
      <MovieActions record={record} onChange={(field, value) => onChange(movie.id, field, value)} />
      <Link className="detail-link" href={`/movies/${movie.id}`}>상세 보기 · 감상 기록 →</Link>
    </article>
  );
}
