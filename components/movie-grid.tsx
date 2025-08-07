import MovieCard from './movie-card'
import { Movie } from '@/types/movie'

interface MovieGridProps {
  movies: Movie[]
  onMovieClick: (imdbID: string) => void
}

export default function MovieGrid({ movies, onMovieClick }: MovieGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onClick={() => onMovieClick(movie.imdbID)}
        />
      ))}
    </div>
  )
}
