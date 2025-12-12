'use client';

import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('Preparing Dante\'s Balls...');

  const loadingMessages = [
    'Initializing Dante\'s Birthday Extravaganza...',
    'Calibrating Robotics for Party Mode...',
    'Loading Vinyl Records... Please Wait',
    'Spinning Classic Rock...',
    'Booting up NYU MakerSpace Projects...',
    'Almost there...',
    'Preparing the celebration...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        
        // Increment progress with some randomness for realism
        const increment = Math.random() * 15 + 5;
        const newProgress = Math.min(prev + increment, 100);
        
        // Update message at certain intervals
        const messageIndex = Math.floor(newProgress / 15);
        if (messageIndex < loadingMessages.length) {
          setMessage(loadingMessages[messageIndex]);
        }
        
        return newProgress;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-900 to-orange-900 flex items-center justify-center z-50">
      <div className="text-center text-white px-8">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4">DANTE'S BALLS</h1>
          <p className="text-xl md:text-2xl italic opacity-80">Museum of Art</p>
        </div>
        
        <div className="max-w-md mx-auto mb-6">
          <div className="bg-amber-900/50 rounded-full h-8 border-2 border-amber-700 overflow-hidden">
            <div 
              className="bg-amber-500 h-full transition-all duration-300 ease-out flex items-center justify-end pr-2"
              style={{ width: `${progress}%` }}
            >
              <span className="text-xs font-bold text-amber-900">{Math.round(progress)}%</span>
            </div>
          </div>
        </div>
        
        <p className="text-lg opacity-75 font-mono">{message}</p>
        
        <div className="mt-8 text-sm opacity-50">
          <p>Please wait while we authenticate the balls...</p>
        </div>
      </div>
    </div>
  );
}
