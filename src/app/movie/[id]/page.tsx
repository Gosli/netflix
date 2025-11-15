import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeftIcon, PlayIcon, PlusIcon, HandThumbUpIcon } from '@heroicons/react/24/outline';
import { PlayIcon as PlayIconSolid } from '@heroicons/react/24/solid';
import { fetchMovieById, fetchTVShowById, getBackdropUrl, getImageUrl, getTitle, truncateText } from '@/lib/tmdb';
import { MovieDetail } from '@/types/movie';
import Header from '@/components/Header';

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

// Loading component
function MovieDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#111] text-white">
      <Header />
      <div className="pt-20">
        <div className="relative h-[60vh] bg-gray-800 animate-pulse" />
        <div className="px-4 md:px-8 py-8 space-y-6">
          <div className="h-8 bg-gray-600 rounded w-1/3 animate-pulse" />
          <div className="h-4 bg-gray-600 rounded w-1/2 animate-pulse" />
          <div className="h-4 bg-gray-600 rounded w-3/4 animate-pulse" />
        </div>
      </div>
    </div>
  );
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

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movie = await getMovieDetail(id);

  if (!movie) {
    notFound();
  }

  const title = getTitle(movie);
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : movie.first_air_date
    ? new Date(movie.first_air_date).getFullYear()
    : 'N/A';

  return (
    <div className="min-h-screen bg-[#111] text-white">
      <Header />

      {/* Netflix-style Hero Banner */}
      <div
        className="relative w-full h-[448px] flex items-end"
        style={{
          backgroundImage: `url(${getBackdropUrl(movie.backdrop_path, 'original')})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Netflix-style fade bottom gradient */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[7.4rem]"
          style={{
            background: 'linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(17,17,17,1) 100%)'
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 pl-[30px] pb-[140px] max-w-4xl">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            <span className="text-sm">Back to Home</span>
          </Link>

          {/* Title - Netflix style */}
          <h1 className="text-[3rem] font-[800] leading-tight mb-4 text-white">
            {title}
          </h1>

          {/* Metadata */}
          <div className="flex items-center space-x-4 mb-6 text-sm">
            <span className="text-green-400 font-semibold">
              {Math.round(movie.vote_average * 10)}% Match
            </span>
            <span>{releaseYear}</span>
            {movie.runtime && <span>{movie.runtime} min</span>}
            <span className="border border-gray-400 px-2 py-1 text-xs">
              {movie.adult ? '18+' : 'PG-13'}
            </span>
          </div>

          {/* Netflix-style Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              className="flex items-center space-x-2 text-black font-bold px-8 py-2 rounded-[0.2vw] transition-all duration-200 hover:bg-[#e6e6e6]"
              style={{ backgroundColor: 'rgba(255,255,255,1)' }}
            >
              <PlayIconSolid className="w-5 h-5" />
              <span>Play</span>
            </button>
            <button
              className="flex items-center space-x-2 text-white font-bold px-8 py-2 rounded-[0.2vw] transition-all duration-200 hover:bg-[#e6e6e6] hover:text-black"
              style={{ backgroundColor: 'rgba(51,51,51,0.5)' }}
            >
              <PlusIcon className="w-5 h-5" />
              <span>My List</span>
            </button>
          </div>

          {/* Description - Netflix style with truncation */}
          <p className="text-[0.8rem] max-w-[360px] leading-relaxed text-white">
            {truncateText(movie.overview, 150)}
          </p>
        </div>
      </div>

      {/* Netflix-style Details Section */}
      <div className="px-[30px] py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - Netflix style layout */}
          <div className="lg:col-span-3 space-y-6">
            {/* Full Overview */}
            <div>
              <p className="text-white leading-relaxed text-base">{movie.overview}</p>
            </div>

            {/* Netflix-style metadata */}
            <div className="text-sm text-gray-300 space-y-2">
              {movie.genres && movie.genres.length > 0 && (
                <div className="flex">
                  <span className="text-gray-400 min-w-[100px]">Genres:</span>
                  <span>{movie.genres.map((genre) => genre.name).join(', ')}</span>
                </div>
              )}

              <div className="flex">
                <span className="text-gray-400 min-w-[100px]">Rating:</span>
                <span>{movie.vote_average.toFixed(1)}/10 ({movie.vote_count.toLocaleString()} votes)</span>
              </div>

              {(movie.release_date || movie.first_air_date) && (
                <div className="flex">
                  <span className="text-gray-400 min-w-[100px]">Released:</span>
                  <span>{new Date(movie.release_date || movie.first_air_date || '').getFullYear()}</span>
                </div>
              )}

              {movie.runtime && (
                <div className="flex">
                  <span className="text-gray-400 min-w-[100px]">Duration:</span>
                  <span>{movie.runtime} minutes</span>
                </div>
              )}

              {movie.production_companies && movie.production_companies.length > 0 && (
                <div className="flex">
                  <span className="text-gray-400 min-w-[100px]">Production:</span>
                  <span>{movie.production_companies.slice(0, 3).map((company) => company.name).join(', ')}</span>
                </div>
              )}

              {movie.tagline && (
                <div className="flex">
                  <span className="text-gray-400 min-w-[100px]">Tagline:</span>
                  <span className="italic">"{movie.tagline}"</span>
                </div>
              )}
            </div>
          </div>

          {/* Compact Sidebar */}
          <div className="lg:col-span-1">
            <Image
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={title}
              width={200}
              height={300}
              className="rounded shadow-lg w-full max-w-[200px] mx-auto lg:mx-0"
              sizes="200px"
            />
          </div>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="h-20" />
    </div>
  );
}
