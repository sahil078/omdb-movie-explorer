import { Search, Film } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="relative mb-6">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
          <Search className="w-12 h-12 text-gray-400" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          <Film className="w-4 h-4 text-white" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2">No movies found</h3>
      <p className="text-gray-600 max-w-md">
        We couldn't find any movies matching your search criteria. Try adjusting your search terms or filters.
      </p>
      
      <div className="mt-6 text-sm text-gray-500">
        <p>💡 Try searching for popular titles like "Avengers", "Batman", or "Game of Thrones"</p>
      </div>
    </div>
  )
}
