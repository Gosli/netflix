'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlayIcon, PlusIcon } from '@heroicons/react/24/solid';
import { Movie } from '@/types/movie';
import { fetchNetflixOriginals, getBackdropUrl, getTitle, truncateText } from '@/lib/tmdb';

export default function HeroBanner() {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBannerMovie() {
      try {
        const movies = await fetchNetflixOriginals();
        if (movies && movies.length > 0) {
          const randomMovie = movies[Math.floor(Math.random() * movies.length)];
          setMovie(randomMovie);
        }
      } catch (error) {
        console.error('Error fetching banner movie:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchBannerMovie();
  }, []);

  if (loading) {
    return (
      <div className="relative h-[70vh] bg-gray-900 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="relative h-[70vh] bg-gray-900">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-xl">No content available</div>
        </div>
      </div>
    );
  }

  return (
    <header className="relative h-[70vh] text-white object-contain">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={getBackdropUrl(movie.backdrop_path, 'original')}
          alt={getTitle(movie)}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111] via-[rgba(37,37,37,0.61)] to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="ml-8 md:ml-16 pt-8 max-w-2xl">
          {/* Title */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
            {getTitle(movie)}
          </h1>

          {/* Buttons */}
          <div className="flex space-x-4 mb-6">
            <button className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded-md font-bold hover:bg-gray-200 transition duration-200">
              <PlayIcon className="w-5 h-5" />
              <span>Play</span>
            </button>
            <button className="flex items-center space-x-2 bg-gray-500/70 text-white px-6 py-3 rounded-md font-bold hover:bg-gray-400/70 transition duration-200">
              <PlusIcon className="w-5 h-5" />
              <span>My List</span>
            </button>
          </div>

          {/* Description */}
          <p className="text-sm md:text-base lg:text-lg max-w-md lg:max-w-lg leading-relaxed drop-shadow-lg">
            {truncateText(movie.overview, 150)}
          </p>
        </div>
      </div>
    </header>
  );
}