
import React, { useState } from 'react';

export const BerlinPage: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const [pin, setPin] = useState('');
  const [tries, setTries] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [towersFound, setTowersFound] = useState(0);

  const hints = [
    "4 cifre...",
    "iphone",
    "lo sai",
    "rivoluzione",
    "ottobre",
    "0711"
  ];

  const handlePin = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === '0711') {
          setUnlocked(true);
        } else {
          setTimeout(() => {
            setPin('');
            setTries(t => t + 1);
          }, 500);
        }
      }
    }
  };

  const distractors = ['💩', '🤡', '🦶', '🍌', '🍆', '🌈', '🔥', '✨', '👑', '🍕', '🍻', '🤡'];
  
  const createGrid = () => {
    const totalItems = 100; // Slightly less for mobile performance
    const towerPositions = new Set<number>();
    while (towerPositions.size < 5) {
      towerPositions.add(Math.floor(Math.random() * totalItems));
    }
    
    return Array.from({ length: totalItems }, (_, i) => ({
      id: i,
      isTower: towerPositions.has(i),
      found: false,
      distractorChar: distractors[Math.floor(Math.random() * distractors.length)]
    }));
  };

  const [gridState, setGridState] = useState(createGrid());

  const findTower = (id: number) => {
    setGridState(prev => prev.map(item => {
        if (item.id === id && item.isTower && !item.found) {
            setTowersFound(f => f + 1);
            return { ...item, found: true };
        }
        return item;
    }));
  };

  return (
    <div className="z-10 w-full max-w-4xl flex flex-col items-center gap-4 md:gap-6 p-2 md:p-4">
      {!unlocked ? (
        <div className="bg-gray-800 border-4 md:border-8 border-gray-600 p-4 md:p-8 shadow-2xl rounded-sm w-full max-w-sm">
          <div className="mb-4 md:mb-6 text-center">
             <h2 className="text-2xl md:text-4xl font-black text-white uppercase italic mb-2">L'ARMADIO</h2>
             <div className="bg-green-900 text-green-400 p-2 font-mono text-xl md:text-2xl border-2 md:border-4 border-gray-900">
               {pin.padEnd(4, '_')}
             </div>
             <p className="mt-2 md:mt-4 text-yellow-400 font-bold bg-black p-1 text-sm md:text-base">
               {hints[Math.min(tries, hints.length - 1)]}
             </p>
          </div>
          
          <div className="grid grid-cols-3 gap-2 md:gap-4 max-w-[240px] mx-auto">
            {['1','2','3','4','5','6','7','8','9','C','0','E'].map(d => (
              <button
                key={d}
                onClick={() => d === 'C' ? setPin('') : handlePin(d)}
                className="win95-button h-10 w-10 md:h-12 md:w-12 text-black font-black text-lg md:text-xl"
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-cyan-500 border-4 border-white p-4 md:p-8 rounded-3xl w-full text-center">
          <h2 className="text-2xl md:text-4xl font-black mb-4 uppercase">🥶 CONGELATA! 🥶</h2>
          <div className="text-[80px] md:text-[120px] mb-4 md:mb-8 relative inline-block">
            <span className="relative z-10">👩‍🦰</span>
            <div className="absolute inset-0 flex items-center justify-center text-7xl md:text-9xl z-20 opacity-60">❄️</div>
          </div>
          <p className="text-sm md:text-xl font-bold mb-4 md:mb-6 text-white bg-blue-900/50 p-2">
            Trova le 5 TV Tower (🗼)! ({towersFound}/5)
          </p>

          <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-12 gap-1 bg-white/20 p-2 rounded-xl overflow-y-auto max-h-64 md:max-h-96">
            {gridState.map(item => (
              <button
                key={item.id}
                onClick={() => findTower(item.id)}
                className={`text-xl md:text-2xl p-1 rounded hover:bg-white/40 transition-colors ${item.found ? 'bg-yellow-400 scale-125' : ''}`}
              >
                {item.found ? '🔥' : (item.isTower ? '🗼' : item.distractorChar)}
              </button>
            ))}
          </div>

          {towersFound >= 5 && (
            <div className="mt-6 md:mt-8 animate-bounce">
                <button 
                  onClick={onNext}
                  className="bg-red-600 text-white font-black text-xl md:text-3xl px-8 py-4 md:px-12 md:py-6 rounded-full border-4 md:border-8 border-yellow-400"
                >
                  SCONGELATA! 👉
                </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
