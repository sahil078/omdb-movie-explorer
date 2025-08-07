'use client'

import { useState } from 'react'
import Header from '@/components/header'
import SearchFilters from '@/components/search-filters'
import MovieGrid from '@/components/movie-grid'
import Pagination from '@/components/pagination'
import MovieModal from '@/components/movie-modal'
import LoadingSpinner from '@/components/loading-spinner'
import EmptyState from '@/components/empty-state'
import ErrorState from '@/components/error-state'
import { Movie, MovieDetails, SearchFilters as SearchFiltersType } from '@/types/movie'

// Mock data for demonstration
const mockMovies: Movie[] = [
  {
    imdbID: "tt3896198",
    Title: "Guardians of the Galaxy Vol. 2",
    Year: "2017",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_SX300.jpg"
  },
  {
    imdbID: "tt0848228",
    Title: "The Avengers",
    Year: "2012",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
  },
  {
    imdbID: "tt4154756",
    Title: "Avengers: Infinity War",
    Year: "2018",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
  },
  {
    imdbID: "tt4154796",
    Title: "Avengers: Endgame",
    Year: "2019",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg"
  },
  {
    imdbID: "tt0944947",
    Title: "Game of Thrones",
    Year: "2011–2019",
    Type: "series",
    Poster: "https://m.media-amazon.com/images/M/MV5BN2IzYzBiOTQtNGZmMi00NDI5LTgxMzMtN2EzZjA1NjhlOGMxXkEyXkFqcGc@._V1_SX300.jpg"
  },
  {
    imdbID: "tt0903747",
    Title: "Breaking Bad",
    Year: "2008–2013",
    Type: "series",
    Poster: "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGc@._V1_SX300.jpg"
  },
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg"
  },
  {
    imdbID: "tt0468569",
    Title: "The Dark Knight",
    Year: "2008",
    Type: "movie",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg"
  }
]

const OMDB_API_KEY = '9817de05'
const OMDB_BASE_URL = 'https://www.omdbapi.com/'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<SearchFiltersType>({
    type: 'all',
    year: ''
  })
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null)
  const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingDetails, setIsLoadingDetails] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [movies, setMovies] = useState<Movie[]>(mockMovies)
  const [totalResults, setTotalResults] = useState(mockMovies.length)

  const fetchMovieDetails = async (imdbID: string) => {
    setIsLoadingDetails(true)
    try {
      const response = await fetch(`${OMDB_BASE_URL}?i=${imdbID}&apikey=${OMDB_API_KEY}`)
      const data = await response.json()
      
      if (data.Response === 'True') {
        setMovieDetails(data)
      } else {
        throw new Error(data.Error || 'Failed to fetch movie details')
      }
    } catch (error) {
      console.error('Error fetching movie details:', error)
      setError('Failed to load movie details. Please try again.')
    } finally {
      setIsLoadingDetails(false)
    }
  }

  const handleSearch = (query: string, searchFilters: SearchFiltersType) => {
    setIsLoading(true)
    setError(null)
    
    // Simulate API call for search (you can replace this with actual OMDb search API)
    setTimeout(() => {
      // Filter mock data based on search and filters
      let filteredMovies = mockMovies.filter(movie => 
        movie.Title.toLowerCase().includes(query.toLowerCase())
      )
      
      if (searchFilters.type !== 'all') {
        filteredMovies = filteredMovies.filter(movie => movie.Type === searchFilters.type)
      }
      
      if (searchFilters.year && searchFilters.year !== "any") {
        filteredMovies = filteredMovies.filter(movie => 
          movie.Year.includes(searchFilters.year)
        )
      }
      
      setMovies(filteredMovies)
      setTotalResults(filteredMovies.length)
      setCurrentPage(1)
      setIsLoading(false)
    }, 1000)
  }

  const handleMovieClick = async (imdbID: string) => {
    setSelectedMovie(imdbID)
    setMovieDetails(null)
    await fetchMovieDetails(imdbID)
  }

  const handleCloseModal = () => {
    setSelectedMovie(null)
    setMovieDetails(null)
    setError(null)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Simulate loading for page change
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }

  const totalPages = Math.ceil(totalResults / 10)
  const startIndex = (currentPage - 1) * 10
  const endIndex = startIndex + 10
  const currentMovies = movies.slice(startIndex, endIndex)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <SearchFilters
          onSearch={handleSearch}
          isLoading={isLoading}
        />
        
        <div className="mt-8">
          {isLoading ? (
            <LoadingSpinner />
          ) : error && !selectedMovie ? (
            <ErrorState message={error} onRetry={() => handleSearch(searchQuery, filters)} />
          ) : currentMovies.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing {startIndex + 1}-{Math.min(endIndex, totalResults)} of {totalResults} results
                </p>
              </div>
              
              <MovieGrid
                movies={currentMovies}
                onMovieClick={handleMovieClick}
              />
              
              {totalPages > 1 && (
                <div className="mt-12">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>
      
      {selectedMovie && (
        <MovieModal
          movieDetails={movieDetails}
          isOpen={!!selectedMovie}
          onClose={handleCloseModal}
          isLoading={isLoadingDetails}
          error={error}
          onRetry={() => fetchMovieDetails(selectedMovie)}
        />
      )}
    </div>
  )
}
