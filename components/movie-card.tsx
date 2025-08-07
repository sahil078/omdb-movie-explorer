import Image from 'next/image'
import { Calendar, Film, Tv } from 'lucide-react'
import { Movie } from '@/types/movie'

interface MovieCardProps {
  movie: Movie
  onClick: () => void
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/placeholder.svg?height=450&width=300&text=No+Image'
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl group"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder.svg?height=450&width=300&text=No+Image'}
          alt={movie.Title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
            {movie.Type === 'movie' ? (
              <Film className="w-3 h-3 text-blue-600" />
            ) : (
              <Tv className="w-3 h-3 text-purple-600" />
            )}
            <span className="text-xs font-medium capitalize text-gray-700">
              {movie.Type}
            </span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {movie.Title}
        </h3>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">{movie.Year}</span>
        </div>
      </div>
    </div>
  )
}
