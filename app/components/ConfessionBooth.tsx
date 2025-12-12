'use client';

import { useState } from 'react';

interface Confession {
  id: number;
  text: string;
  timestamp: Date;
}

export default function ConfessionBooth() {
  const [confession, setConfession] = useState('');
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!confession.trim()) {
      alert('Please enter a confession. Even a small one. We\'re not picky.');
      return;
    }

    setIsSubmitting(true);
    setSubmitCount(prev => prev + 1);

    // Fake processing time
    setTimeout(() => {
      const newConfession: Confession = {
        id: Date.now(),
        text: confession,
        timestamp: new Date()
      };
      
      setConfessions(prev => [newConfession, ...prev]);
      setConfession('');
      setIsSubmitting(false);
      
      // Easter egg messages
      if (submitCount === 4) {
        alert('You\'ve submitted 5 confessions. We\'re starting to worry about you.');
      } else if (submitCount === 9) {
        alert('10 confessions! We\'re calling the authorities. (Just kidding. Or are we?)');
      }
    }, 1000);
  };

  return (
    <section className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-lg shadow-2xl p-8 border-4 border-purple-700">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-2">🎂 Birthday Guestbook</h2>
        <p className="text-lg text-purple-200 mb-6 italic">
          Share your favorite Dante memory or wish him a happy birthday!
        </p>
        
        <div className="bg-black/40 rounded-lg p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={confession}
              onChange={(e) => setConfession(e.target.value)}
              placeholder="Leave a birthday message, share a memory, or just say something nice..."
              className="w-full h-32 p-4 rounded bg-white dark:bg-gray-800 text-black dark:text-white border-2 border-purple-400 focus:border-purple-600 focus:outline-none resize-none"
              disabled={isSubmitting}
            />
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors"
            >
              {isSubmitting ? 'Submitting...' : 'Send Birthday Message'}
            </button>
          </form>
        </div>
        
        {confessions.length > 0 && (
          <div className="bg-black/30 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-white mb-4">
              Birthday Messages ({confessions.length})
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {confessions.map((conf) => (
                <div
                  key={conf.id}
                  className="bg-white/10 backdrop-blur-sm rounded p-4 border-l-4 border-purple-400"
                >
                  <p className="text-white mb-2">{conf.text}</p>
                  <p className="text-xs text-purple-300 opacity-75">
                    {conf.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-6 text-center text-purple-200 text-sm italic">
          <p>
            [Narrator]: All messages are collected with love. 
            And stored in a database. For posterity. And science.
          </p>
        </div>
      </div>
    </section>
  );
}
