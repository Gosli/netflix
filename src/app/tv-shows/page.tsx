'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import MovieRow from '@/components/MovieRow';
import MovieModal from '@/components/MovieModal';
import { Movie } from '@/types/movie';
import { fetchNetflixOriginals, fetchPopularTVShows } from '@/lib/tmdb';

export default function TVShowsPage() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tvShows, setTVShows] = useState<Movie[]>([]);
  const [netflixOriginals, setNetflixOriginals] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTVShows = async () => {
      try {
        const [originals, popular] = await Promise.all([
          fetchNetflixOriginals(),
          fetchPopularTVShows(),
        ]);
        setNetflixOriginals(originals);
        setTVShows(popular);
      } catch (error) {
        console.error('Failed to fetch TV shows:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTVShows();
  }, []);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#111]">
        <Header />
        <div className="pt-24 flex items-center justify-center h-screen">
          <div className="text-white text-xl">Loading TV Shows...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">TV Shows</h1>

        <div className="space-y-8">
          {netflixOriginals.length > 0 && (
            <MovieRow
              title="Netflix Originals"
              movies={netflixOriginals}
              isLargeRow={true}
              onMovieClick={handleMovieClick}
            />
          )}

          {tvShows.length > 0 && (
            <MovieRow
              title="Popular TV Shows"
              movies={tvShows}
              onMovieClick={handleMovieClick}
            />
          )}
        </div>
      </div>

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