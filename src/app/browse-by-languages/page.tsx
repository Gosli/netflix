'use client';

import Header from '@/components/Header';

export default function BrowseByLanguagesPage() {
  const languages = [
    'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese',
    'Japanese', 'Korean', 'Hindi', 'Arabic', 'Turkish', 'Russian'
  ];

  return (
    <main className="min-h-screen bg-[#111]">
      <Header />

      <div className="pt-24 px-4 md:px-8">
        <h1 className="text-white text-4xl font-bold mb-8">Browse by Languages</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {languages.map((language) => (
            <div
              key={language}
              className="bg-gray-800 hover:bg-gray-700 p-6 rounded-lg cursor-pointer transition-colors"
            >
              <h3 className="text-white text-lg font-semibold">{language}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Footer spacing */}
      <div className="h-20" />
    </main>
  );
}