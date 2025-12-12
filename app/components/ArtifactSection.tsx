'use client';

import Image from 'next/image';

export default function ArtifactSection() {
  return (
    <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 rounded-lg shadow-2xl p-8 md:p-12 border-8 border-amber-600">
      <div className="max-w-5xl mx-auto">
        {/* Title Section */}
        <div className="text-center mb-8">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 text-amber-900 dark:text-amber-100">
            The Blue Artifact
          </h2>
          <p className="text-2xl md:text-3xl italic opacity-80 mb-2">
            A Rare and Mysterious Discovery
          </p>
          <p className="text-lg opacity-75">
            Featured in celebration of Dante's birthday
          </p>
        </div>
        
        {/* Main Artifact Display */}
        <div className="bg-white dark:bg-gray-950 rounded-2xl p-8 md:p-12 shadow-2xl border-4 border-amber-400 mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Large Image */}
            <div className="flex-shrink-0">
              <div className="relative w-64 h-96 md:w-80 md:h-[500px] lg:w-96 lg:h-[600px] bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-8 shadow-inner border-4 border-amber-300">
                <Image
                  src="/images/blue-sculpture.jpg"
                  alt="The Blue Artifact - A mysterious sculpted teardrop"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
            </div>
            
            {/* Details */}
            <div className="flex-1 space-y-6">
              <div className="space-y-4">
                <div className="bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg border-2 border-amber-300">
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2 uppercase tracking-wide">
                    Dimensions
                  </p>
                  <p className="text-3xl font-bold text-amber-900 dark:text-amber-100">8¼" × 4¾"</p>
                </div>
                
                <div className="bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg border-2 border-amber-300">
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2 uppercase tracking-wide">
                    Material
                  </p>
                  <p className="text-2xl italic text-amber-900 dark:text-amber-100">Solid blue, sculpted material</p>
                </div>
                
                <div className="bg-amber-100 dark:bg-amber-900/30 p-4 rounded-lg border-2 border-amber-300">
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2 uppercase tracking-wide">
                    Condition
                  </p>
                  <p className="text-2xl text-amber-900 dark:text-amber-100">Excellent</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-amber-200 to-orange-200 dark:from-amber-900 dark:to-orange-900 p-6 rounded-lg border-2 border-amber-400">
                <p className="text-lg font-semibold text-amber-900 dark:text-amber-100 mb-3">
                  Historical Significance
                </p>
                <p className="text-base leading-relaxed text-amber-800 dark:text-amber-200">
                  A mysterious teardrop-shaped artifact with distinctive vertical ridges and a small circular opening at the top. 
                  Its origin remains unknown, but its presence adds an air of intrigue and wonder to any collection. 
                  This carefully documented piece represents precision, mystery, and the beauty of the unknown.
                </p>
              </div>
              
              <div className="bg-black/80 text-white p-5 rounded-lg border-2 border-gray-700">
                <p className="text-sm font-mono italic leading-relaxed">
                  [Narrator]: This artifact was carefully documented with precision measurements. 
                  Why? We're not entirely sure. But it looks important. Very important. 
                  The kind of important that makes you want to build a whole website around it.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Museum Label Style Footer */}
        <div className="bg-amber-900 text-white p-6 rounded-lg text-center">
          <p className="text-lg font-bold mb-2">🎂 Happy Birthday Dante! 🎂</p>
          <p className="text-sm opacity-90 italic">
            This artifact is presented in celebration of another remarkable year
          </p>
        </div>
      </div>
    </section>
  );
}