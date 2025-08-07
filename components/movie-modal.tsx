'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { X, Star, Calendar, Clock, Globe, Award, Users, User, Pen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MovieDetails } from '@/types/movie'

interface MovieModalProps {
  movieDetails: MovieDetails | null,
  isLoading: boolean;
  error: string | null;
  onRetry: () => Promise<void>;
  isOpen: boolean
  onClose: () => void
}

export default function MovieModal({ movieDetails, isOpen, onClose }: MovieModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/placeholder.svg?height=600&width=400&text=No+Image'
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full"
        >
          <X className="w-5 h-5" />
        </Button>

        {/* Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          <div className="grid md:grid-cols-[300px_1fr] gap-0">
            {/* Poster */}
            <div className="relative aspect-[2/3] md:aspect-auto">
              <Image
                src={movieDetails?.Poster && movieDetails.Poster !== 'N/A' ? movieDetails.Poster : '/placeholder.svg?height=600&width=400&text=No+Image'}
                alt={movieDetails?.Title || 'Movie poster'}
                fill
                className="object-cover"
                onError={handleImageError}
              />
            </div>

            {/* Details */}
            <div className="p-6 md:p-8">
              <div className="space-y-6">
                {/* Title and Basic Info */}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {movieDetails?.Title}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {movieDetails?.Year}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {movieDetails?.Runtime}
                    </div>
                    <Badge variant="secondary" className="capitalize">
                      {movieDetails?.Type}
                    </Badge>
                    <Badge variant="outline">
                      {movieDetails?.Rated}
                    </Badge>
                  </div>

                  {/* Genres */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {movieDetails?.Genre.split(', ').map((genre) => (
                      <Badge key={genre} variant="secondary">
                        {genre}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Ratings */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {movieDetails?.Ratings.map((rating) => (
                    <div key={rating.Source} className="bg-gray-50 rounded-xl p-4 text-center">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="font-bold text-lg">{rating.Value}</span>
                      </div>
                      <p className="text-xs text-gray-600">{rating.Source}</p>
                    </div>
                  ))}
                </div>

                {/* Plot */}
                <div>
                  <h3 className="font-semibold text-lg mb-2">Plot</h3>
                  <p className="text-gray-700 leading-relaxed">{movieDetails?.Plot}</p>
                </div>

                {/* Cast and Crew */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Director
                    </h3>
                    <p className="text-gray-700">{movieDetails?.Director}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <Pen className="w-5 h-5" />
                      Writer
                    </h3>
                    <p className="text-gray-700">{movieDetails?.Writer}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Actors
                  </h3>
                  <p className="text-gray-700">{movieDetails?.Actors}</p>
                </div>

                {/* Additional Info */}
                <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Details
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Language:</span> {movieDetails?.Language || 'N/A'}</p>
                      <p><span className="font-medium">Country:</span> {movieDetails?.Country}</p>
                      <p><span className="font-medium">Released:</span> {movieDetails?.Released}</p>
                      {movieDetails?.BoxOffice !== 'N/A' && (
                        <p><span className="font-medium">Box Office:</span> {movieDetails?.BoxOffice}</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <Award className="w-5 h-5" />
                      Awards
                    </h3>
                    <p className="text-sm text-gray-700">{movieDetails?.Awards}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
