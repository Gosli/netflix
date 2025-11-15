'use client';

import Header from '@/components/Header';

export default function GamesPage() {
  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">Games</h1>

        <div className="text-center py-20">
          <p className="text-white text-xl mb-4">Netflix Games</p>
          <p className="text-gray-400">
            Games section coming soon. Experience gaming on Netflix.
          </p>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="h-20" />
    </main>
  );
}