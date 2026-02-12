
import React from 'react';

export const FinalPage: React.FC<{ onReset: () => void }> = ({ onReset }) => {
  return (
    <div className="z-10 w-full max-w-2xl text-center space-y-6 md:space-y-8 p-4 md:p-8 bg-black/70 rounded-[30px] md:rounded-[50px] border-[8px] md:border-[15px] border-double border-pink-500 animate-in zoom-in duration-1000 relative overflow-hidden">
      {/* Background chaotic hearts - Increased count for "un casino" */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        {[...Array(40)].map((_, i) => (
          <div 
            key={i}
            className="absolute animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              fontSize: `${15 + Math.random() * 50}px`,
              animationDelay: `${Math.random() * 3}s`,
              transform: `rotate(${Math.random() * 360}deg)`,
              color: ['#ff0066', '#ffcc00', '#00ffcc', '#ffffff', '#ff66ff'][i % 5]
            }}
          >
            {['❤️', '💖', '💝', '✨', '🌈', '👣', '💎', '🍭'][i % 8]}
          </div>
        ))}
      </div>

      <div className="space-y-4 relative z-10">
        <h1 className="text-4xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-yellow-300 via-green-400 via-blue-500 to-purple-500 animate-pulse drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
           ❤️ VI VOGLIO BENE ❤️
        </h1>
        <div className="bg-white/10 p-4 md:p-8 rounded-2xl md:rounded-3xl italic text-lg md:text-3xl border-2 md:border-4 border-dotted border-white backdrop-blur-sm shadow-[0_0_30px_rgba(255,0,255,0.3)]">
          "non so dirvelo a voce, quindi vi ho fatto questo sito web di merda"
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 md:gap-4 relative z-10">
        <div className="text-4xl md:text-7xl animate-bounce">💅</div>
        <div className="text-4xl md:text-7xl animate-spin">💖</div>
        <div className="text-4xl md:text-7xl animate-bounce delay-150">👟</div>
        <div className="text-4xl md:text-7xl animate-pulse">🌈</div>
        <div className="text-4xl md:text-7xl animate-spin delay-300">💝</div>
        <div className="text-4xl md:text-7xl shake">👣</div>
        <div className="text-4xl md:text-7xl animate-bounce delay-75">🔥</div>
        <div className="text-4xl md:text-7xl spinning">🍕</div>
      </div>

      <div className="pt-6 md:pt-12 relative z-10">
        <p className="text-xs md:text-base text-yellow-300 font-bold mb-4 bg-black/40 inline-block px-4 py-1 border-2 border-yellow-300">
          Ricomincia se vuoi vedere l'altro messaggio!
        </p>
        <button 
          onClick={onReset}
          className="win95-button relative text-2xl md:text-4xl px-8 py-4 md:px-16 md:py-8 text-black bg-yellow-400 hover:bg-white transition-all transform hover:scale-110 active:scale-95 border-4 md:border-8 border-black glitter-bg w-full md:w-auto"
        >
          RICOMINCIA 🔄
        </button>
      </div>

      <div className="marquee font-mono text-pink-300 text-sm md:text-2xl mt-4 md:mt-8">
        GRAZIE PER ESSERCI SEMPRE 💖 MARIA 💖 MAURO 💖 INES 71 ANNI 💖 VIA EUSEBIO BLANCO 461 💖 BERLIN 💖 PIOGGIA DI PIEDI 💖 VOGLIO BENE A TUTTI VOI 💖 MATE TIME 💖
      </div>
    </div>
  );
};
