'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import LoadingScreen from './components/LoadingScreen';
import ArtifactSection from './components/ArtifactSection';
import RoboticsSection from './components/RoboticsSection';
import VinylSection from './components/VinylSection';
import MakerSpaceSection from './components/MakerSpaceSection';
import ConfessionBooth from './components/ConfessionBooth';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleDanteClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 4 && clickCount < 5) {
      setShowSecret(true);
      setTimeout(() => setShowSecret(false), 5000);
    }
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b-8 border-amber-900 bg-gradient-to-r from-amber-800 to-orange-800 text-white p-6 md:p-8 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-2">
                Happy Birthday Dante! 🎂
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl italic opacity-90">
                Presenting: The Blue Artifact
              </p>
            </div>
            <div 
              className="cursor-pointer transform transition-transform hover:scale-105 active:scale-95 relative"
              onClick={handleDanteClick}
              title="Click me 5 times for a surprise!"
            >
              <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <Image
                  src="/images/dante-portrait.jpg"
                  alt="Dante Minasyan"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-1 -right-1 text-3xl md:text-4xl">🎂</div>
            </div>
          </div>
        </div>
      </header>

      {/* Narration Box (Arrested Development style) */}
      <div className="bg-black text-white p-4 text-center font-mono text-sm md:text-base">
        <p className="max-w-5xl mx-auto">
          [Narrator]: And so we find ourselves at the unveiling of a remarkable artifact. 
          A mysterious blue sculpture. A teardrop of wonder. A celebration of Dante's birthday. 
          Let the exhibition begin.
        </p>
      </div>

      {/* Secret Message */}
      {showSecret && (
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 text-center animate-pulse border-y-4 border-yellow-300">
          <p className="text-3xl font-bold mb-2">
            🎉 SECRET UNLOCKED! 🎉
          </p>
          <p className="text-xl">
            Happy Birthday Dante! You found the easter egg. Your dedication to the artifact is appreciated.
          </p>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-12">
        
        {/* The Featured Artifact - MAIN EVENT */}
        <ArtifactSection />

        {/* About Dante Section */}
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 border-4 border-blue-600">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
                <Image
                  src="/images/dante-portrait.jpg"
                  alt="Dante Minasyan"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">About the Collector</h2>
              <p className="text-lg md:text-xl leading-relaxed mb-4">
                Dante Minasyan is an NYU student, robotics enthusiast, vinyl collector, 
                and all-around awesome person. From building robots to spinning classic rock 
                records, Dante brings passion and creativity to everything he does.
              </p>
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 p-4 rounded-lg border-2 border-blue-400">
                <p className="text-xl font-bold mb-1">🎉 Happy Birthday! 🎉</p>
                <p className="text-base opacity-90">
                  Here's to another year of innovation, music, and making things work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Other Sections - Smaller and Secondary */}
        <div className="grid md:grid-cols-2 gap-6">
          <RoboticsSection />
          <VinylSection />
        </div>

        <MakerSpaceSection />

        {/* Birthday Guestbook */}
        <ConfessionBooth />

        {/* Footer */}
        <footer className="border-t-8 border-amber-900 bg-gradient-to-r from-amber-800 to-orange-800 text-white p-8 rounded-lg shadow-xl">
          <div className="text-center space-y-3">
            <p className="text-2xl md:text-3xl font-bold">Happy Birthday Dante! 🎂🎉</p>
            <p className="text-lg opacity-90 italic">
              Celebrating another year with the Blue Artifact
            </p>
            <div className="pt-4 border-t border-white/20 mt-4">
              <p className="text-sm opacity-75">
                Built with Next.js, TypeScript, and a whole lot of goofiness
              </p>
              <p className="text-xs mt-2 opacity-60">
                © 2024 Dante's Birthday Website. The artifact is real. Probably.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}