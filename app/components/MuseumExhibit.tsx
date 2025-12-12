'use client';

import { useState } from 'react';

interface Artifact {
  id: number;
  title: string;
  description: string;
  year: string;
  medium: string;
  significance: string;
  rarity: string;
}

const artifacts: Artifact[] = [
  {
    id: 1,
    title: 'The Original Balls',
    description: 'The very first documented instance of Dante possessing balls. This rare artifact dates back to birth, when Dante first entered the world with characteristic confidence.',
    year: 'Circa Birth',
    medium: 'Organic Material, Confidence',
    significance: 'Foundational',
    rarity: 'One of a kind (allegedly)'
  },
  {
    id: 2,
    title: 'The Bold Decision Balls',
    description: 'These balls were famously used when Dante decided to [REDACTED FOR PRIVACY]. Historians still debate the exact moment, but witnesses report it was "very ballsy."',
    year: 'Various Dates',
    medium: 'Chutzpah, Decision-Making',
    significance: 'Historical',
    rarity: 'Common occurrence'
  },
  {
    id: 3,
    title: 'The Social Balls',
    description: 'Exhibited during social gatherings where Dante would confidently engage with strangers. These balls are known for their magnetic properties and ability to attract interesting conversations.',
    year: 'Ongoing',
    medium: 'Social Fabric, Charm',
    significance: 'Cultural',
    rarity: 'Seasonally available'
  },
  {
    id: 4,
    title: 'The Work Balls',
    description: 'Professional-grade balls used in workplace scenarios. Noted for their polished appearance and ability to withstand Monday mornings.',
    year: 'Business Days',
    medium: 'Professionalism, Grit',
    significance: 'Economic',
    rarity: 'Corporate exclusive'
  },
  {
    id: 5,
    title: 'The Birthday Balls (Special Edition)',
    description: 'These are the BIRTHDAY BALLS - charged with extra celebration energy. Handle with care, as they may cause spontaneous partying.',
    year: 'Today (and counting)',
    medium: 'Pure Celebration, Friendship',
    significance: 'EXTREMELY SIGNIFICANT',
    rarity: 'Once per year (like clockwork)'
  }
];

export default function MuseumExhibit() {
  const [selectedArtifact, setSelectedArtifact] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 border-4 border-amber-600">
      <h2 className="text-4xl font-bold mb-2">The Collection</h2>
      <p className="text-lg mb-6 italic opacity-75">
        Each artifact has been authenticated by experts. The experts were us.
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artifacts.map((artifact) => (
          <div
            key={artifact.id}
            className={`bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-6 border-4 cursor-pointer transition-all ${
              selectedArtifact === artifact.id
                ? 'border-amber-600 scale-105 shadow-2xl'
                : hoveredId === artifact.id
                ? 'border-amber-400 shadow-lg'
                : 'border-amber-200 hover:border-amber-300'
            }`}
            onClick={() => setSelectedArtifact(selectedArtifact === artifact.id ? null : artifact.id)}
            onMouseEnter={() => setHoveredId(artifact.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl font-bold text-amber-900 dark:text-amber-200">
                {artifact.title}
              </h3>
              <span className="text-4xl">⚽</span>
            </div>
            
            <div className="space-y-2 mb-4">
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Year: <span className="font-normal">{artifact.year}</span>
              </p>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Medium: <span className="font-normal italic">{artifact.medium}</span>
              </p>
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                Rarity: <span className="font-normal">{artifact.rarity}</span>
              </p>
            </div>
            
            <p className="text-sm mb-3 leading-relaxed">
              {artifact.description}
            </p>
            
            <div className="bg-amber-200 dark:bg-amber-900 p-2 rounded mt-4">
              <p className="text-xs font-bold text-amber-900 dark:text-amber-100">
                Significance: {artifact.significance}
              </p>
            </div>
            
            {selectedArtifact === artifact.id && (
              <div className="mt-4 p-4 bg-yellow-200 dark:bg-yellow-900 rounded border-2 border-yellow-400 animate-pulse">
                <p className="text-xs font-mono text-yellow-900 dark:text-yellow-100">
                  [Narrator]: This particular artifact is currently on display. 
                  No touching. Please respect the balls.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-8 bg-gray-100 dark:bg-gray-700 p-4 rounded text-center">
        <p className="text-sm italic opacity-75">
          *All artifacts are conceptual. Physical representations not available. 
          No refunds. Dante's actual balls are his own property and not for sale.
        </p>
      </div>
    </section>
  );
}
