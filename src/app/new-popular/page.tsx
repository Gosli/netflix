'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import MovieRow from '@/components/MovieRow';
import MovieModal from '@/components/MovieModal';
import { Movie } from '@/types/movie';
import { fetchTrending, fetchPopularMovies, fetchPopularTVShows } from '@/lib/tmdb';

export default function NewPopularPage() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [popularTVShows, setPopularTVShows] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [trendingContent, movies, tvShows] = await Promise.all([
          fetchTrending(),
          fetchPopularMovies(),
          fetchPopularTVShows(),
        ]);
        setTrending(trendingContent);
        setPopularMovies(movies);
        setPopularTVShows(tvShows);
      } catch (error) {
        console.error('Failed to fetch content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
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
          <div className="text-white text-xl">Loading New & Popular...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">New & Popular</h1>

        <div className="space-y-8">
          {trending.length > 0 && (
            <MovieRow
              title="Trending Now"
              movies={trending}
              onMovieClick={handleMovieClick}
            />
          )}

          {popularMovies.length > 0 && (
            <MovieRow
              title="Popular Movies"
              movies={popularMovies}
              onMovieClick={handleMovieClick}
            />
          )}

          {popularTVShows.length > 0 && (
            <MovieRow
              title="Popular TV Shows"
              movies={popularTVShows}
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