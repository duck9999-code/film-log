'use client';

import { useState } from 'react';
import { genres } from '@/data/movies';
import { useRecords } from '@/components/RecordProvider';
import MovieCard from '@/components/MovieCard';

export default function MovieBoard({ movies, onlyRecords = false }) {
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');
  const { records, changeRecord } = useRecords();

  const favoriteCount = movies.filter((movie) => records[movie.id]?.favorite).length;
  const watchedCount = movies.filter((movie) => records[movie.id]?.watched).length;
  const progress = movies.length ? Math.round(watchedCount / movies.length * 100) : 0;

  const filtered = movies
    .filter((movie) => !onlyRecords || records[movie.id]?.favorite || records[movie.id]?.watched || records[movie.id]?.note)
    .filter((movie) => genre === 'all' || movie.genre === genre)
    .filter((movie) => movie.title.includes(keyword.trim()) || movie.director.includes(keyword.trim()));

  return (
    <section>
      <div className="stats">
        <div><span>전체 영화</span><strong>{movies.length}<small>편</small></strong></div>
        <div><span>즐겨찾기</span><strong>{favoriteCount}<small>편</small></strong></div>
        <div><span>감상 완료</span><strong>{watchedCount}<small>편</small></strong></div>
        <div><span>감상 진행률</span><strong>{progress}<small>%</small></strong><div className="progress"><div style={{ width: `${progress}%` }} /></div></div>
      </div>
      <div className="filter-panel">
        <label htmlFor="movie-search">영화 검색</label>
        <input id="movie-search" className="search" type="search" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="제목 또는 감독을 입력하세요" />
        <div className="tabs">
          {genres.map((item) => (
            <button key={item.key} type="button" className={genre === item.key ? 'tab active' : 'tab'} onClick={() => setGenre(item.key)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count">검색 결과 {filtered.length}편</p>
      {filtered.length === 0 ? (
        <div className="empty">{onlyRecords ? '조건에 맞는 기록이 없습니다. 영화 목록에서 기록을 시작해 보세요.' : '조건에 맞는 영화가 없습니다. 다른 검색어나 장르를 선택해 보세요.'}</div>
      ) : (
        <div className="movie-grid">
          {filtered.map((movie) => <MovieCard key={movie.id} movie={movie} record={records[movie.id]} onChange={changeRecord} />)}
        </div>
      )}
    </section>
  );
}
