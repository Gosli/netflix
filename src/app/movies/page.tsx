'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import MovieRow from '@/components/MovieRow';
import MovieModal from '@/components/MovieModal';
import { Movie } from '@/types/movie';
import { fetchPopularMovies, fetchTopRated, fetchActionMovies, fetchComedyMovies } from '@/lib/tmdb';

export default function MoviesPage() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [actionMovies, setActionMovies] = useState<Movie[]>([]);
  const [comedyMovies, setComedyMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [popular, rated, action, comedy] = await Promise.all([
          fetchPopularMovies(),
          fetchTopRated(),
          fetchActionMovies(),
          fetchComedyMovies(),
        ]);
        setPopularMovies(popular);
        setTopRated(rated);
        setActionMovies(action);
        setComedyMovies(comedy);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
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
          <div className="text-white text-xl">Loading Movies...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">Movies</h1>

        <div className="space-y-8">
          {popularMovies.length > 0 && (
            <MovieRow
              title="Popular Movies"
              movies={popularMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {topRated.length > 0 && (
            <MovieRow
              title="Top Rated Movies"
              movies={topRated}
              onMovieClick={handleMovieClick}
            />
          )}

          {actionMovies.length > 0 && (
            <MovieRow
              title="Action Movies"
              movies={actionMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {comedyMovies.length > 0 && (
            <MovieRow
              title="Comedy Movies"
              movies={comedyMovies}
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