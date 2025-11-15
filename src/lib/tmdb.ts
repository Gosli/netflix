import { Movie, MovieDetail, TMDBDiscoverResponse } from '@/types/movie';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = '3e3c8ca6943ba0b6d45362a5f35a3909'; // Hardcoded for now to avoid env issues

// API endpoints configuration
export const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
  fetchSciFiMovies: `/discover/movie?api_key=${API_KEY}&with_genres=878`,
  fetchThrillerMovies: `/discover/movie?api_key=${API_KEY}&with_genres=53`,
} as const;

// Generic fetch function
async function tmdbFetch<T>(endpoint: string): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  console.log(`Fetching TMDB API: ${url}`);

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/json',
    }
  });

  if (!response.ok) {
    throw new Error(`TMDB API request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  console.log(`✅ Successfully fetched: ${endpoint}`);
  return data;
}

// Fetch trending content
export async function fetchTrending(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchTrending);
  return data.results;
}

// Fetch Netflix Originals
export async function fetchNetflixOriginals(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchNetflixOriginals);
  // Since this endpoint returns TV shows, mark them as such
  return data.results.map(item => ({ ...item, media_type: 'tv' as const }));
}

// Fetch top rated movies
export async function fetchTopRated(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchTopRated);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch action movies
export async function fetchActionMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchActionMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch comedy movies
export async function fetchComedyMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchComedyMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch horror movies
export async function fetchHorrorMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchHorrorMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch romance movies
export async function fetchRomanceMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchRomanceMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch documentaries
export async function fetchDocumentaries(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchDocumentaries);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch Sci-Fi movies
export async function fetchSciFiMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchSciFiMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch thriller movies
export async function fetchThrillerMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<TMDBDiscoverResponse>(requests.fetchThrillerMovies);
  return data.results.map(item => ({ ...item, media_type: 'movie' as const }));
}

// Fetch movie details by ID
export async function fetchMovieById(id: string): Promise<MovieDetail> {
  const endpoint = `/movie/${id}?api_key=${API_KEY}&append_to_response=videos,credits`;
  return tmdbFetch<MovieDetail>(endpoint);
}

// Fetch TV show details by ID
export async function fetchTVShowById(id: string): Promise<MovieDetail> {
  const endpoint = `/tv/${id}?api_key=${API_KEY}&append_to_response=videos,credits`;
  return tmdbFetch<MovieDetail>(endpoint);
}

// Search for movies and TV shows
export async function searchMulti(query: string): Promise<Movie[]> {
  const endpoint = `/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;
  const data = await tmdbFetch<TMDBDiscoverResponse>(endpoint);
  return data.results;
}

// Get popular movies
export async function fetchPopularMovies(): Promise<Movie[]> {
  const endpoint = `/movie/popular?api_key=${API_KEY}`;
  const data = await tmdbFetch<TMDBDiscoverResponse>(endpoint);
  return data.results;
}

// Get popular TV shows
export async function fetchPopularTVShows(): Promise<Movie[]> {
  const endpoint = `/tv/popular?api_key=${API_KEY}`;
  const data = await tmdbFetch<TMDBDiscoverResponse>(endpoint);
  return data.results;
}

// Utility function to get image URL
export function getImageUrl(path: string | null, size: string = 'w500'): string {
  if (!path) return '/placeholder-movie.svg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

// Get backdrop image URL (for hero banners)
export function getBackdropUrl(path: string | null, size: string = 'original'): string {
  if (!path) return '/placeholder-backdrop.svg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}

// Utility function to get movie/show title
export function getTitle(movie: Movie): string {
  return movie.title || movie.name || movie.original_title || movie.original_name || 'Untitled';
}

// Utility function to get release date
export function getReleaseDate(movie: Movie): string {
  return movie.release_date || movie.first_air_date || '';
}

// Utility function to truncate overview text
export function truncateText(text: string, maxLength: number = 150): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}