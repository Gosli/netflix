'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { XMarkIcon, PlayIcon, PlusIcon, HandThumbUpIcon } from '@heroicons/react/24/outline';
import { PlayIcon as PlayIconSolid } from '@heroicons/react/24/solid';
import { Movie, MovieDetail } from '@/types/movie';
import { fetchMovieById, fetchTVShowById, getBackdropUrl, getImageUrl, getTitle, truncateText } from '@/lib/tmdb';

interface MovieModalProps {
  isOpen: boolean;
  onClose: () => void;
  movie: Movie | null;
}

async function getMovieDetail(id: string): Promise<MovieDetail | null> {
  try {
    // Try fetching as movie first
    const movie = await fetchMovieById(id);
    return movie;
  } catch (movieError) {
    try {
      // If that fails, try fetching as TV show
      const tvShow = await fetchTVShowById(id);
      return tvShow;
    } catch (tvError) {
      console.error(`Failed to fetch content with ID ${id}:`, { movieError, tvError });
      return null;
    }
  }
}

export default function MovieModal({ isOpen, onClose, movie }: MovieModalProps) {
  const [movieDetail, setMovieDetail] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && movie) {
      setLoading(true);
      getMovieDetail(movie.id.toString())
        .then((detail) => {
          setMovieDetail(detail);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isOpen, movie]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !movie) return null;

  const title = getTitle(movie);
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : movie.first_air_date
    ? new Date(movie.first_air_date).getFullYear()
    : 'N/A';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-[90vw] max-w-4xl max-h-[90vh] bg-[#181818] rounded-lg overflow-hidden shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/70 hover:bg-black/90 rounded-full flex items-center justify-center transition-colors"
        >
          <XMarkIcon className="w-5 h-5 text-white" />
        </button>

        <div className="overflow-y-auto max-h-[90vh]">
          {/* Hero Section */}
          <div className="relative">
            {/* Background Image */}
            <div
              className="relative w-full h-[400px] bg-cover bg-center"
              style={{
                backgroundImage: `url(${getBackdropUrl(movie.backdrop_path, 'original')})`,
              }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  {title}
                </h1>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-4">
                  <button className="flex items-center gap-2 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition-colors">
                    <PlayIconSolid className="w-5 h-5" />
                    Play
                  </button>
                  <button className="w-10 h-10 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                    <PlusIcon className="w-5 h-5 text-white" />
                  </button>
                  <button className="w-10 h-10 rounded-full border-2 border-gray-400 hover:border-white flex items-center justify-center transition-colors">
                    <HandThumbUpIcon className="w-5 h-5 text-white" />
                  </button>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-4 text-sm text-white">
                  <span className="text-green-400 font-semibold">
                    {Math.round(movie.vote_average * 10)}% Match
                  </span>
                  <span>{releaseYear}</span>
                  {movieDetail?.runtime && <span>{movieDetail.runtime} min</span>}
                  <span className="border border-gray-400 px-2 py-1 text-xs">
                    {movie.adult ? '18+' : 'PG-13'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8">
            {loading ? (
              <div className="text-center py-8">
                <div className="text-white">Loading details...</div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-4">
                  <p className="text-white leading-relaxed">
                    {movie.overview}
                  </p>

                  {movieDetail?.genres && movieDetail.genres.length > 0 && (
                    <div>
                      <span className="text-gray-400">Genres: </span>
                      <span className="text-gray-300">
                        {movieDetail.genres.map((genre) => genre.name).join(', ')}
                      </span>
                    </div>
                  )}

                  <div className="text-sm text-gray-300 space-y-1">
                    <div>
                      <span className="text-gray-400">Rating: </span>
                      <span>{movie.vote_average.toFixed(1)}/10</span>
                    </div>

                    {movieDetail?.production_companies && movieDetail.production_companies.length > 0 && (
                      <div>
                        <span className="text-gray-400">Production: </span>
                        <span>
                          {movieDetail.production_companies.slice(0, 2).map((company) => company.name).join(', ')}
                        </span>
                      </div>
                    )}

                    {movieDetail?.tagline && (
                      <div>
                        <span className="text-gray-400">Tagline: </span>
                        <span className="italic">"{movieDetail.tagline}"</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sidebar */}
                <div className="md:col-span-1">
                  <Image
                    src={getImageUrl(movie.poster_path, 'w500')}
                    alt={title}
                    width={200}
                    height={300}
                    className="rounded shadow-lg w-full max-w-[200px] mx-auto"
                    sizes="200px"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}