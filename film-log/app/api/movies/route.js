import movies from '@/data/movies';

export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  const result = genre ? movies.filter((movie) => movie.genre === genre) : movies;
  return Response.json(result);
}
