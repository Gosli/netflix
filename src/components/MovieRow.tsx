'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon, PlayIcon, PlusIcon, HandThumbUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { PlayIcon as PlayIconSolid } from '@heroicons/react/24/solid';
import { Movie } from '@/types/movie';
import { getImageUrl, getTitle } from '@/lib/tmdb';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  isLargeRow?: boolean;
  onMovieClick: (movie: Movie) => void;
}

export default function MovieRow({ title, movies, isLargeRow = false, onMovieClick }: MovieRowProps) {
  const [hoveredMovie, setHoveredMovie] = useState<number | null>(null);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftScroll(scrollLeft > 0);
      setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      const newScrollLeft = direction === 'left'
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      handleScroll(); // Initial check
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [movies]);

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="mb-8 text-white relative group">
      {/* Title */}
      <h2 className="text-lg md:text-xl font-semibold mb-4 ml-4 md:ml-8">
        {title}
      </h2>

      {/* Scroll Container */}
      <div className="relative">
        {/* Left Scroll Button */}
        {showLeftScroll && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 w-12 bg-black/50 hover:bg-black/80 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
          >
            <ChevronLeftIcon className="w-6 h-6 text-white" />
          </button>
        )}

        {/* Right Scroll Button */}
        {showRightScroll && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 w-12 bg-black/50 hover:bg-black/80 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100"
          >
            <ChevronRightIcon className="w-6 h-6 text-white" />
          </button>
        )}

        {/* Movies Container */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-2 px-4 md:px-8 scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie) => {
            const imagePath = isLargeRow ? movie.poster_path : movie.backdrop_path;
            const imageUrl = getImageUrl(imagePath, isLargeRow ? 'w342' : 'w500');

            return (
              <div
                key={movie.id}
                className="flex-shrink-0 transition-transform duration-300 hover:scale-110 cursor-pointer relative group"
                onMouseEnter={() => setHoveredMovie(movie.id)}
                onMouseLeave={() => {
                  setHoveredMovie(null);
                  setHoveredButton(null);
                }}
              >
                <div className="relative">
                  <Image
                    src={imageUrl}
                    alt={getTitle(movie)}
                    width={isLargeRow ? 200 : 300}
                    height={isLargeRow ? 300 : 169}
                    className={`rounded-md object-cover transition-all duration-300 ${
                      isLargeRow
                        ? 'w-[150px] h-[225px] md:w-[200px] md:h-[300px]'
                        : 'w-[240px] h-[135px] md:w-[300px] md:h-[169px]'
                    }`}
                    sizes={isLargeRow ? '200px' : '300px'}
                  />

                  {/* Netflix-style Hover Card */}
                  {hoveredMovie === movie.id && (
                    <div className="absolute inset-0 bg-black/40 rounded-md">
                      <div className="absolute inset-0 flex flex-col justify-end p-3">
                        {/* Title at top */}
                        <div className="absolute top-3 left-3 right-3 text-white">
                          <p className="text-sm font-bold truncate">
                            {getTitle(movie)}
                          </p>
                        </div>

                        {/* Content at bottom */}
                        <div className="space-y-3">
                          {/* Action Buttons */}
                          <div className="flex items-center justify-between">
                            <div className="flex gap-1">
                              {/* Play Button */}
                              <div className="relative">
                                <button
                                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                                  onMouseEnter={() => setHoveredButton(`play-${movie.id}`)}
                                  onMouseLeave={() => setHoveredButton(null)}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    // Handle play action
                                  }}
                                >
                                  <PlayIconSolid className="w-4 h-4 text-black ml-0.5" />
                                </button>
                                {/* Tooltip */}
                                {hoveredButton === `play-${movie.id}` && (
                                  <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-[60] shadow-lg">
                                    Play
                                  </div>
                                )}
                              </div>

                              {/* Add to List Button */}
                              <div className="relative">
                                <button
                                  className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors"
                                  onMouseEnter={() => setHoveredButton(`add-${movie.id}`)}
                                  onMouseLeave={() => setHoveredButton(null)}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    // Handle add to list action
                                  }}
                                >
                                  <PlusIcon className="w-4 h-4 text-white" />
                                </button>
                                {/* Tooltip */}
                                {hoveredButton === `add-${movie.id}` && (
                                  <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-[60] shadow-lg">
                                    Add to List
                                  </div>
                                )}
                              </div>

                              {/* Like Button */}
                              <div className="relative">
                                <button
                                  className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors"
                                  onMouseEnter={() => setHoveredButton(`like-${movie.id}`)}
                                  onMouseLeave={() => setHoveredButton(null)}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    // Handle like action
                                  }}
                                >
                                  <HandThumbUpIcon className="w-4 h-4 text-white" />
                                </button>
                                {/* Tooltip */}
                                {hoveredButton === `like-${movie.id}` && (
                                  <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-[60] shadow-lg">
                                    Like
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* More Info Button */}
                            <div className="relative">
                              <button
                                className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors"
                                onMouseEnter={() => setHoveredButton(`info-${movie.id}`)}
                                onMouseLeave={() => setHoveredButton(null)}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onMovieClick(movie);
                                }}
                              >
                                <ChevronDownIcon className="w-4 h-4 text-white" />
                              </button>
                              {/* Tooltip */}
                              {hoveredButton === `info-${movie.id}` && (
                                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none z-[60] shadow-lg">
                                  More Info
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Quick Info */}
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-green-400 font-semibold">
                              {Math.round((movie.vote_average || 0) * 10)}% Match
                            </span>
                            <span className="text-gray-300">
                              {(() => {
                                const date = movie.release_date || movie.first_air_date;
                                if (!date) return 'N/A';
                                const year = new Date(date).getFullYear();
                                return isNaN(year) ? 'N/A' : year.toString();
                              })()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Click anywhere on card to open modal */}
                <div
                  className="absolute inset-0 cursor-pointer"
                  onClick={() => onMovieClick(movie)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}