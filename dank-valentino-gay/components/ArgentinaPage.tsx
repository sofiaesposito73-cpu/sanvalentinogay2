
import React, { useState, useEffect } from 'react';

export const ArgentinaPage: React.FC<{ onNext: () => void }> = ({ onNext }) => {
  const [clicks, setClicks] = useState(0);
  const [pos, setPos] = useState({ top: '50%', left: '50%' });

  const anecdotes = [
    { icon: "👵", text: "La mia bff si chiama Ines (71 anni)", bg: "bg-pink-600" },
    { icon: "🧻", text: "La carta si butta nel cestino!", bg: "bg-green-600" },
    { icon: "🚕", text: "Via Eusebio Blanco 461...", bg: "bg-yellow-600" }
  ];

  const movePhone = () => {
    const t = Math.random() * 60 + 20;
    const l = Math.random() * 60 + 20;
    setPos({ top: `${t}%`, left: `${l}%` });
  };

  useEffect(() => {
    const interval = setInterval(movePhone, 1200);
    return () => clearInterval(interval);
  }, []);

  const handlePhoneClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setClicks(c => c + 1);
    movePhone();
  };

  const images = [
    'https://dl.dropboxusercontent.com/scl/fi/l7gasp3qta6y9goqzsfnc/WhatsApp-Image-2026-02-11-at-5.31.45-PM-1.jpeg?rlkey=hh0464n77y74al3izgcabuhbd&st=4w2j9ixx&dl=1',
    'https://dl.dropboxusercontent.com/scl/fi/dsap38r8f0m31132d78k0/WhatsApp-Image-2026-02-11-at-5.31.45-PM-2.jpeg?rlkey=y7dhsjgmec4e5sq7e6ccdh5a0&st=6j827l8m&dl=1',
    'https://dl.dropboxusercontent.com/scl/fi/6elvplo27mw5oz2leklve/WhatsApp-Image-2026-02-11-at-5.32.57-PM.jpeg?rlkey=zvgi1tiivl7fpgfq3cnaxu9zb&st=8335q6m4&dl=1',
    'https://dl.dropboxusercontent.com/scl/fi/o8r2jw3nrll94yqlvjk4g/WhatsApp-Image-2026-02-11-at-5.31.45-PM.jpeg?rlkey=xdmcfljporacj4qbtcgk8meoq&st=b7ot9hg5&dl=1'
  ];

  return (
    <div className="z-10 w-full max-w-4xl flex flex-col items-center gap-6 md:gap-12 p-2 md:p-4">
      <div className="bg-blue-600 border-[6px] md:border-[10px] border-double border-white p-4 md:p-8 shadow-[10px_10px_0_rgba(0,0,0,0.5)] w-full rotate-1">
        <h2 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 text-yellow-300 uppercase underline decoration-double italic text-center drop-shadow-lg flex items-center justify-center gap-2 md:gap-4 flex-wrap">
          <img src="https://flagcdn.com/w80/ar.png" className="h-6 md:h-14 shadow-lg border-2 border-white contrast-150 brightness-110" alt="Flag" />
          ARGENTINA
          <img src="https://flagcdn.com/w80/ar.png" className="h-6 md:h-14 shadow-lg border-2 border-white contrast-150 brightness-110" alt="Flag" />
        </h2>
        <div className="space-y-3 md:space-y-6">
          {anecdotes.map((a, i) => (
            <div key={i} className={`${a.bg} p-3 md:p-6 border-2 md:border-4 border-black shadow-md flex items-center gap-3 md:gap-6 transform ${i % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 transition-transform`}>
              <span className="text-3xl md:text-6xl animate-bounce">{a.icon}</span>
              <p className="text-sm md:text-2xl font-black italic text-white uppercase">{a.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative h-64 md:h-96 w-full bg-black/50 border-[6px] md:border-[10px] border-dashed border-red-500 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute top-2 left-2 z-20 bg-yellow-400 text-black px-2 py-1 font-black text-xs md:text-2xl border-2 md:border-4 border-black shake">
          GIOCO: PRENDI IL TELEFONO DI SOFIA! ({clicks}/5)
        </div>
        
        <button
          onClick={handlePhoneClick}
          style={{ top: pos.top, left: pos.left }}
          className="absolute z-10 transition-all duration-500 text-4xl md:text-7xl hover:scale-125 active:scale-50 transform -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_20px_white] cursor-pointer"
        >
          📱
        </button>

        {clicks >= 5 && (
          <div className="absolute inset-0 z-30 bg-green-500/95 flex flex-col items-center justify-center p-4 md:p-8 text-center">
            <h3 className="text-3xl md:text-6xl font-black text-white mb-4 md:mb-8 animate-pulse uppercase">TELEFONO PRESO!</h3>
            <button 
              onClick={onNext}
              className="win95-button text-2xl md:text-5xl text-black bg-white animate-bounce p-6 md:p-12 border-[6px] md:border-[12px] border-red-600 glitter-bg hover:scale-110"
            >
              VAI A BERLINO 🚀
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-2 md:gap-8 flex-wrap justify-center w-full px-2">
        {images.map((url, i) => (
          <div key={i} className={`relative transform ${i % 2 === 0 ? 'rotate-3 md:rotate-6' : '-rotate-3 md:-rotate-6'} hover:rotate-0 transition-transform overflow-hidden`}>
            <img 
              src={url} 
              className={`border-4 md:border-8 ${['border-yellow-400', 'border-pink-400', 'border-blue-400', 'border-green-400'][i]} h-24 w-24 md:h-40 md:w-40 object-cover shadow-2xl contrast-125 brightness-110 
                ${i === 1 ? 'scale-150' : ''} 
                ${i === 2 ? 'object-top' : ''}`} 
              alt={`Argentina Memory ${i}`} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};
