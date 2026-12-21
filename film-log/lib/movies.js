import movies from '@/data/movies';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getMovies() {
  await delay(700);
  return movies;
}

export async function getMovie(id) {
  'use cache';
  await delay(400);
  return movies.find((movie) => movie.id === Number(id));
}
