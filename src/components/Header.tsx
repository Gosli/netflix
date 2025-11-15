'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MagnifyingGlassIcon, BellIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      if (onSearch) {
        onSearch(searchQuery);
      }
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/90 backdrop-blur-sm' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      {/* Desktop Layout */}
      <div className="hidden md:flex items-center px-4 py-4 md:px-8">
        {/* Logo */}
        <button
          onClick={() => window.location.href = '/'}
          className="flex items-center mr-8 cursor-pointer"
        >
          <Image
            src="/Netflix-Logo.png"
            alt="Netflix"
            width={160}
            height={80}
            className="h-8 md:h-10 w-auto"
            priority
          />
        </button>

        {/* Desktop Navigation - Left side after logo */}
        <nav className="flex items-center space-x-6 flex-1">
          <button
            onClick={() => window.location.href = '/'}
            className="text-white hover:text-gray-300 transition-colors text-sm"
          >
            Home
          </button>
          <Link href="/tv-shows" className="text-white hover:text-gray-300 transition-colors text-sm">
            TV Shows
          </Link>
          <Link href="/movies" className="text-white hover:text-gray-300 transition-colors text-sm">
            Movies
          </Link>
          <Link href="/games" className="text-white hover:text-gray-300 transition-colors text-sm">
            Games
          </Link>
          <Link href="/new-popular" className="text-white hover:text-gray-300 transition-colors text-sm">
            New & Popular
          </Link>
          <Link href="/my-list" className="text-white hover:text-gray-300 transition-colors text-sm">
            My List
          </Link>
          <Link href="/browse-by-languages" className="text-white hover:text-gray-300 transition-colors text-sm">
            Browse by Languages
          </Link>
        </nav>

        {/* Right side icons */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, people, genres"
                  className="bg-black/70 border border-white text-white placeholder-gray-400 px-4 py-1 pr-10 text-sm focus:outline-none focus:bg-black/90 transition-colors w-64"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-2 text-white hover:text-gray-300"
                >
                  <MagnifyingGlassIcon className="w-5 h-5" />
                </button>
              </form>
            ) : (
              <button
                className="text-white hover:text-gray-300 transition-colors"
                onClick={() => setIsSearchOpen(true)}
              >
                <MagnifyingGlassIcon className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <BellIcon className="w-6 h-6" />
          </button>

          {/* User Profile */}
          <button className="hover:opacity-80 transition-opacity">
            <Image
              src="/netflix-profile.png"
              alt="Profile"
              width={32}
              height={32}
              className="rounded-sm"
            />
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <button
          onClick={() => window.location.href = '/'}
          className="flex items-center cursor-pointer"
        >
          <Image
            src="/Netflix-Logo.png"
            alt="Netflix"
            width={120}
            height={60}
            className="h-6 w-auto"
            priority
          />
        </button>

        {/* Centered Icons Group */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            {isSearchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="bg-black/70 border border-white text-white placeholder-gray-400 px-3 py-1 pr-8 text-sm focus:outline-none focus:bg-black/90 transition-colors w-48"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-2 text-white hover:text-gray-300"
                >
                  <MagnifyingGlassIcon className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                className="text-white hover:text-gray-300 transition-colors"
                onClick={() => setIsSearchOpen(true)}
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <button className="text-white hover:text-gray-300 transition-colors">
            <BellIcon className="w-5 h-5" />
          </button>

          {/* User Profile */}
          <button className="hover:opacity-80 transition-opacity">
            <Image
              src="/netflix-profile.png"
              alt="Profile"
              width={24}
              height={24}
              className="rounded-sm"
            />
          </button>

          {/* Mobile menu button */}
          <button
            className="text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-sm border-t border-gray-800">
          <nav className="px-4 py-4 space-y-4">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                window.location.href = '/';
              }}
              className="block text-left w-full text-white hover:text-gray-300 transition-colors py-2"
            >
              Home
            </button>
            <Link
              href="/tv-shows"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              TV Shows
            </Link>
            <Link
              href="/movies"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Movies
            </Link>
            <Link
              href="/games"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Games
            </Link>
            <Link
              href="/new-popular"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              New & Popular
            </Link>
            <Link
              href="/my-list"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              My List
            </Link>
            <Link
              href="/browse-by-languages"
              className="block text-white hover:text-gray-300 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Browse by Languages
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
