'use client';

import Header from '@/components/Header';

export default function MyListPage() {
  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">My List</h1>

        <div className="text-center py-20">
          <p className="text-white text-xl mb-4">Your list is empty</p>
          <p className="text-gray-400 mb-6">
            Titles you add to My List will appear here.
          </p>
          <button className="bg-white text-black px-6 py-2 rounded hover:bg-gray-200 transition-colors">
            Browse Titles
          </button>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="h-20" />
    </main>
  );
}