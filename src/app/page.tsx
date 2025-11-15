'use client';

import { Suspense, useState, useEffect } from 'react';
import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';
import MovieModal from '@/components/MovieModal';
import { Movie } from '@/types/movie';
import {
  fetchNetflixOriginals,
  fetchTrending,
  fetchTopRated,
  fetchActionMovies,
  fetchComedyMovies,
  fetchHorrorMovies,
  fetchRomanceMovies,
  fetchDocumentaries,
  fetchSciFiMovies,
  fetchThrillerMovies,
  searchMulti,
} from '@/lib/tmdb';

// Loading component for rows
function RowSkeleton() {
  return (
    <div className="mb-8">
      <div className="h-6 bg-gray-600 rounded w-48 mb-4 ml-4 md:ml-8 animate-pulse" />
      <div className="flex gap-2 px-4 md:px-8">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[240px] h-[135px] md:w-[300px] md:h-[169px] bg-gray-600 rounded-md animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

interface MovieData {
  netflixOriginals: Movie[];
  trending: Movie[];
  topRated: Movie[];
  actionMovies: Movie[];
  comedyMovies: Movie[];
  horrorMovies: Movie[];
  romanceMovies: Movie[];
  documentaries: Movie[];
  scifiMovies: Movie[];
  thrillerMovies: Movie[];
}

export default function HomePage() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [movieData, setMovieData] = useState<MovieData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);

  useEffect(() => {
    const fetchAllMovies = async () => {
      const fetchWithFallback = async (fetchFn: () => Promise<any>) => {
        try {
          return await fetchFn();
        } catch (error) {
          console.warn('Failed to fetch data:', error);
          return [];
        }
      };

      // Fetch core categories first
      const [
        netflixOriginals,
        trending,
        topRated,
        actionMovies,
      ] = await Promise.all([
        fetchWithFallback(fetchNetflixOriginals),
        fetchWithFallback(fetchTrending),
        fetchWithFallback(fetchTopRated),
        fetchWithFallback(fetchActionMovies),
      ]);

      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));

      const [
        comedyMovies,
        horrorMovies,
        romanceMovies,
      ] = await Promise.all([
        fetchWithFallback(fetchComedyMovies),
        fetchWithFallback(fetchHorrorMovies),
        fetchWithFallback(fetchRomanceMovies),
      ]);

      // Another delay
      await new Promise(resolve => setTimeout(resolve, 100));

      const [
        documentaries,
        scifiMovies,
        thrillerMovies,
      ] = await Promise.all([
        fetchWithFallback(fetchDocumentaries),
        fetchWithFallback(fetchSciFiMovies),
        fetchWithFallback(fetchThrillerMovies),
      ]);

      setMovieData({
        netflixOriginals,
        trending,
        topRated,
        actionMovies,
        comedyMovies,
        horrorMovies,
        romanceMovies,
        documentaries,
        scifiMovies,
        thrillerMovies,
      });
      setLoading(false);
    };

    fetchAllMovies();
  }, []);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const results = await searchMulti(query);
        setSearchResults(results);
      } catch (error) {
        console.error('Search failed:', error);
        setSearchResults([]);
      }
    } else {
      setSearchResults([]);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#111]">
        <Header />
        <div className="h-[70vh] bg-gray-900 animate-pulse flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
        <div className="space-y-8 px-4 md:px-8">
          {[...Array(5)].map((_, i) => (
            <RowSkeleton key={i} />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111]">
      <Header onSearch={handleSearch} />

      {/* Hero Banner - Hidden when searching */}
      {!searchQuery && (
        <Suspense
          fallback={
            <div className="h-[70vh] bg-gray-900 animate-pulse flex items-center justify-center">
              <div className="text-white text-xl">Loading...</div>
            </div>
          }
        >
          <HeroBanner />
        </Suspense>
      )}

      {/* Search Results */}
      {searchQuery && (
        <div className="pt-24 px-4 md:px-8">
          <h2 className="text-white text-2xl font-bold mb-6">
            Search results for "{searchQuery}"
          </h2>
          {searchResults.length > 0 ? (
            <MovieRow
              title="Search Results"
              movies={searchResults}
              onMovieClick={handleMovieClick}
            />
          ) : (
            <div className="text-white text-center py-20">
              <p className="text-xl">No results found for "{searchQuery}"</p>
              <p className="text-gray-400 mt-2">Try searching for something else</p>
            </div>
          )}
        </div>
      )}

      {/* Movie Rows - Hidden when searching */}
      {!searchQuery && (
        <div className="relative z-10 -mt-20">
          <div className="space-y-8">
          {/* Netflix Originals - Large Row */}
          {movieData?.netflixOriginals && movieData.netflixOriginals.length > 0 && (
            <MovieRow
              title="Netflix Originals"
              movies={movieData.netflixOriginals}
              isLargeRow={true}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Trending Now */}
          {movieData?.trending && movieData.trending.length > 0 && (
            <MovieRow
              title="Trending Now"
              movies={movieData.trending}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Top Rated */}
          {movieData?.topRated && movieData.topRated.length > 0 && (
            <MovieRow
              title="Top Rated"
              movies={movieData.topRated}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Action Movies */}
          {movieData?.actionMovies && movieData.actionMovies.length > 0 && (
            <MovieRow
              title="Action Movies"
              movies={movieData.actionMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Comedy Movies */}
          {movieData?.comedyMovies && movieData.comedyMovies.length > 0 && (
            <MovieRow
              title="Comedy Movies"
              movies={movieData.comedyMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Horror Movies */}
          {movieData?.horrorMovies && movieData.horrorMovies.length > 0 && (
            <MovieRow
              title="Horror Movies"
              movies={movieData.horrorMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Romance Movies */}
          {movieData?.romanceMovies && movieData.romanceMovies.length > 0 && (
            <MovieRow
              title="Romance Movies"
              movies={movieData.romanceMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Sci-Fi Movies */}
          {movieData?.scifiMovies && movieData.scifiMovies.length > 0 && (
            <MovieRow
              title="Sci-Fi Movies"
              movies={movieData.scifiMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Thriller Movies */}
          {movieData?.thrillerMovies && movieData.thrillerMovies.length > 0 && (
            <MovieRow
              title="Thriller Movies"
              movies={movieData.thrillerMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {/* Documentaries */}
          {movieData?.documentaries && movieData.documentaries.length > 0 && (
            <MovieRow
              title="Documentaries"
              movies={movieData.documentaries}
              onMovieClick={handleMovieClick}
            />
          )}
          </div>
        </div>
      )}

      {/* Footer spacing */}
      <div className="h-20" />

      {/* Movie Modal */}
      <MovieModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        movie={selectedMovie}
      />
    </main>
  );
}
