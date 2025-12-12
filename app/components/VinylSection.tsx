'use client';

import { useState } from 'react';

const vinylGenres = [
  { artist: 'Led Zeppelin', album: 'Led Zeppelin IV', year: '1971', emoji: '🎸' },
  { artist: 'Pink Floyd', album: 'The Dark Side of the Moon', year: '1973', emoji: '🌙' },
  { artist: 'The Beatles', album: 'Abbey Road', year: '1969', emoji: '🎹' },
  { artist: 'The Who', album: 'Who\'s Next', year: '1971', emoji: '🥁' },
  { artist: 'Jimi Hendrix', album: 'Are You Experienced', year: '1967', emoji: '🎸' },
  { artist: 'Black Sabbath', album: 'Paranoid', year: '1970', emoji: '⚡' },
];

export default function VinylSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg shadow-xl p-8 border-4 border-purple-800 text-white">
      <h2 className="text-4xl font-bold mb-4">💿 Dante's Vinyl Collection</h2>
      <p className="text-xl mb-6 italic opacity-90">
        Classic rock, spinning since the '70s. Just like Dante's dance moves.
      </p>
      
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {vinylGenres.map((record, index) => (
          <div
            key={index}
            className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 transition-all cursor-pointer ${
              hoveredIndex === index 
                ? 'border-purple-400 scale-105 shadow-2xl' 
                : 'border-purple-600 hover:border-purple-400'
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="text-5xl mb-3 text-center">{record.emoji}</div>
            <h3 className="text-xl font-bold mb-2 text-center">{record.album}</h3>
            <p className="text-center opacity-90 mb-1">{record.artist}</p>
            <p className="text-center text-sm opacity-75">{record.year}</p>
            {hoveredIndex === index && (
              <div className="mt-4 bg-yellow-500 text-black p-2 rounded text-xs text-center font-bold animate-pulse">
                ⚠️ Caution: Excessive headbanging ahead
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="bg-black/30 rounded-lg p-4 text-center">
        <p className="text-sm italic opacity-75">
          [Narrator]: Each record has been carefully curated. The collection grows. 
          The neighbors complain. But the music must play on.
        </p>
      </div>
    </section>
  );
}
