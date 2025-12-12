'use client';

import { useEffect, useState } from 'react';

interface BallsCounterProps {
  count: number;
  onMention: () => void;
}

export default function BallsCounter({ count, onMention }: BallsCounterProps) {
  const [showAlert, setShowAlert] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    if (count > 0 && count % 5 === 0) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }
  }, [count]);

  const handleReset = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 9) {
      // Easter egg: after 10 clicks, actually reset
      window.location.reload();
    }
  };

  const getCommentary = () => {
    if (count === 0) return 'The counter is ready. Balls have not yet been mentioned.';
    if (count === 1) return 'The ball has been mentioned once. Coincidence?';
    if (count < 5) return 'The balls are accumulating. Science is happening.';
    if (count < 10) return 'This is getting statistically significant.';
    if (count < 20) return 'We may need to upgrade our servers.';
    if (count < 50) return 'This is unprecedented in ball-mentioning history.';
    return 'The balls... they\'re everywhere. Help.';
  };

  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-2xl p-6 border-4 border-purple-800">
      <div className="bg-black/30 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold">Balls Mention Counter™</h2>
          <button
            onClick={handleReset}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-bold transition-colors"
            title={clickCount >= 9 ? 'One more click...' : `Click ${10 - clickCount} more times to reset`}
          >
            RESET {clickCount > 0 && `(${10 - clickCount})`}
          </button>
        </div>
        
        <div className="text-center my-6">
          <div 
            className="text-7xl md:text-9xl font-bold mb-2 pulse-glow cursor-pointer hover:scale-110 transition-transform"
            onClick={onMention}
            title="Click to increment (for science)"
          >
            {count}
          </div>
          <p className="text-xl opacity-90 italic">
            Balls Mentioned (and counting)
          </p>
        </div>
        
        <div className="bg-black/40 rounded p-4 mb-4">
          <p className="text-lg font-mono">{getCommentary()}</p>
        </div>
        
        {showAlert && (
          <div className="bg-yellow-500 text-black p-4 rounded font-bold text-center animate-pulse">
            ⚠️ MILESTONE: {count} balls mentioned! We should probably call someone.
          </div>
        )}
        
        <div className="mt-4 text-sm opacity-75 italic text-center">
          [Narrator]: The counter only works if you actually mention "balls" somewhere. 
          We're still working on the mind-reading feature.
        </div>
      </div>
    </div>
  );
}
