
import React, { useState, useEffect, useRef } from 'react';
import { EmojiRain } from './components/EmojiRain';
import { ArgentinaPage } from './components/ArgentinaPage';
import { BerlinPage } from './components/BerlinPage';
import { FinalPage } from './components/FinalPage';

type View = 'START' | 'MAIN' | 'STORY' | 'ARGENTINA' | 'BERLIN' | 'FINAL';

// Audio URLs
const MUSIC_URLS = {
  MAIN: 'https://dl.dropboxusercontent.com/scl/fi/wq81tckiyluqwp74v8x7i/Haddaway-What-is-love-low-quality.mp3?rlkey=r4qbdzra5sg06xq50zt3get1c&st=9gyc80rm&dl=1',
  MARIA: 'https://dl.dropboxusercontent.com/scl/fi/fhtebifxxf9pg5o5ga3is/spinning-rat.mp3?rlkey=prk3cm68l4a7k1wd2npdm2qks&st=fodhp8v3&dl=1',
  MAURO: 'https://dl.dropboxusercontent.com/scl/fi/k3qatp34f89xdetpcaa2d/funky-town-low-quality-fish.mp3?rlkey=bsypuuas8jnnb0xo1luy0foqx&e=1&st=itdjwbim&dl=1',
  ARGENTINA: 'https://dl.dropboxusercontent.com/scl/fi/gv7rewy2teu698ramgskj/Gasolina-Low-Quality.mp3?rlkey=iblygyv0hnx4flxq9h6uyulxn&st=o9a0wzcb&dl=1',
  BERLIN: 'https://dl.dropboxusercontent.com/scl/fi/280nifsgsdoc35hes6nfg/ussr-anthem-lowest-quality-ever.mp3?rlkey=jt27k73x23b24gtxxu8n16gzw&st=7bf5d9qb&dl=1',
  FINAL: 'https://dl.dropboxusercontent.com/scl/fi/xno0nwror0cbfz6os104s/We-are-Charlie-Kirk-Phonk-Remix.mp3?rlkey=huoz3iktsa2aui4b15470w3xz&st=a3k1pj82&dl=1',
};

export default function App() {
  const [view, setView] = useState<View>('START');
  const [target, setTarget] = useState<'MARIA' | 'MAURO' | null>(null);
  const [storyStep, setStoryStep] = useState(0);
  const musicRef = useRef<HTMLAudioElement | null>(null);

  const playMusic = (url: string) => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current = null;
    }
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.5;
    audio.play().catch(() => {});
    musicRef.current = audio;
  };

  useEffect(() => {
    if (view === 'MAIN') playMusic(MUSIC_URLS.MAIN);
    if (view === 'STORY') {
      if (target === 'MARIA') playMusic(MUSIC_URLS.MARIA);
      if (target === 'MAURO') playMusic(MUSIC_URLS.MAURO);
    }
    if (view === 'ARGENTINA') playMusic(MUSIC_URLS.ARGENTINA);
    if (view === 'BERLIN') playMusic(MUSIC_URLS.BERLIN);
    if (view === 'FINAL') playMusic(MUSIC_URLS.FINAL);
  }, [view, target]);

  const startApp = () => {
    setView('MAIN');
  };

  const handleStoryChoice = (choice: 'MARIA' | 'MAURO') => {
    setTarget(choice);
    setStoryStep(0);
    setView('STORY');
  };

  const nextStoryStep = () => {
    if (storyStep < 3) {
      setStoryStep(prev => prev + 1);
    } else {
      setView('ARGENTINA');
    }
  };

  const reset = () => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current = null;
    }
    setView('START');
    setTarget(null);
    setStoryStep(0);
  };

  return (
    <div className={`min-h-screen relative flex flex-col items-center justify-center p-4 overflow-x-hidden transition-colors duration-500 ${view === 'START' ? '' : 'bg-fuchsia-600'}`}>
      
      {view === 'START' && (
        <div 
          className="absolute inset-0 z-0 brightness-75 contrast-125"
          style={{
            backgroundImage: `url('https://dl.dropboxusercontent.com/scl/fi/vl9ts1d58hbzg1cz6be82/CIMG9348.JPG?rlkey=hoh3qgr2al3xznym4kskobipb&st=i9gyee08&dl=0')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(1px) contrast(150%) saturate(200%)'
          }}
        />
      )}

      <EmojiRain active={view !== 'START'} />

      {view === 'START' && (
        <div className="z-10 text-center space-y-6 md:space-y-8 bg-black/40 p-6 md:p-12 rounded-3xl md:rounded-full border-[10px] md:border-[20px] border-double border-yellow-400 backdrop-blur-sm w-full max-w-lg md:max-w-none">
          <h1 className="text-4xl md:text-9xl font-black text-yellow-300 drop-shadow-[4px_4px_0_rgba(0,0,0,1)] md:drop-shadow-[8px_8px_0_rgba(0,0,0,1)] blink shake uppercase">
            ALZA IL VOLUME!!!
          </h1>
          <p className="text-white text-xl md:text-3xl font-bold bg-red-600 inline-block px-4 py-2 italic border-4 border-white">
            CRINGE ALERT
          </p>
          <div className="pt-4 md:pt-8">
            <button 
              onClick={startApp}
              className="win95-button text-2xl md:text-4xl px-8 py-4 md:px-16 md:py-8 text-black hover:scale-110 md:hover:scale-125 transition-transform glitter-bg hover:bg-yellow-200 border-4 md:border-8 border-white w-full md:w-auto"
            >
              INIZIA 🚀
            </button>
          </div>
          <div className="flex justify-around mt-4 md:mt-8">
            <span className="text-4xl md:text-6xl spinning">🔥</span>
            <span className="text-4xl md:text-6xl spinning">🔥</span>
            <span className="text-4xl md:text-6xl spinning">🔥</span>
          </div>
        </div>
      )}

      {view === 'MAIN' && (
        <div className="text-center space-y-8 md:space-y-12 z-10 w-full max-w-4xl">
          <div className="bg-yellow-400 p-4 md:p-8 border-[6px] md:border-[10px] border-black rotate-2 shadow-[10px_10px_0_rgba(0,0,0,1)] md:shadow-[20px_20px_0_rgba(0,0,0,1)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full glitter-bg opacity-30 pointer-events-none"></div>
            <h2 className="text-4xl md:text-8xl font-black text-blue-800 uppercase italic drop-shadow-lg">
              Buon San Valentino Gay!
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center">
            <div className="relative group w-full md:w-auto">
              <div className="absolute -inset-2 bg-pink-500 rounded-full blur opacity-75 group-hover:opacity-100 animate-pulse"></div>
              <button 
                onClick={() => handleStoryChoice('MARIA')}
                className="win95-button relative text-2xl md:text-4xl px-8 py-6 md:px-12 md:py-8 text-black bg-pink-300 hover:bg-pink-100 flex flex-col items-center gap-4 transform -rotate-3 md:-rotate-6 hover:rotate-0 transition-all border-4 border-white w-full"
              >
                <span className="text-5xl md:text-7xl animate-bounce">👩‍🦰</span>
                PER MARIA
              </button>
            </div>
            
            <div className="relative group w-full md:w-auto">
              <div className="absolute -inset-2 bg-blue-500 rounded-full blur opacity-75 group-hover:opacity-100 animate-pulse"></div>
              <button 
                onClick={() => handleStoryChoice('MAURO')}
                className="win95-button relative text-2xl md:text-4xl px-8 py-6 md:px-12 md:py-8 text-black bg-blue-300 hover:bg-blue-100 flex flex-col items-center gap-4 transform rotate-3 md:rotate-6 hover:rotate-0 transition-all border-4 border-white w-full"
              >
                <span className="text-5xl md:text-7xl animate-bounce">🧔🏻‍♂️</span>
                PER MAURO
              </button>
            </div>
          </div>

          <div className="marquee text-4xl md:text-6xl font-bold bg-green-500 py-4 border-y-4 md:border-y-8 border-black text-white italic">
             👣 👣 PIOGGIA DI PIEDI IN ARRIVO 👣 👣 TANTI AUGURI 👣 👣 TI VOGLIO BENE 👣 👣 SAN VALENTINO 2024 👣 👣
          </div>
        </div>
      )}

      {view === 'STORY' && target && (
        <div className="text-center space-y-6 md:space-y-8 z-10 w-full max-w-3xl bg-black/60 p-6 md:p-12 rounded-[40px] md:rounded-[100px] border-[8px] md:border-[15px] border-dotted border-yellow-300 shadow-[0_0_50px_rgba(255,255,0,0.5)]">
          {storyStep < 3 ? (
            <div className="space-y-6 md:space-y-8">
              <h3 className="text-4xl md:text-9xl font-black text-red-500 animate-pulse drop-shadow-[2px_2px_0_white] md:drop-shadow-[5px_5px_0_white] shake uppercase">
                {target === 'MARIA' ? 'MAURO VAI VIA!!!' : 'MARIA VAI VIA!!!'}
              </h3>
              <div className="text-xl md:text-3xl text-yellow-300 font-bold bg-blue-900 px-4 py-2 border-2 border-white uppercase">
                CLICCA ANCORA {3 - storyStep} VOLTE SE SEI {target}
              </div>
              <button 
                onClick={nextStoryStep}
                className="win95-button text-2xl md:text-4xl px-8 py-4 md:px-12 md:py-6 text-black bg-yellow-400 hover:scale-110 active:scale-90 w-full md:w-auto"
              >
                VAI VIA {target === 'MARIA' ? 'MAURO' : 'MARIA'}!
              </button>
            </div>
          ) : (
            <div className="space-y-6 md:space-y-8 animate-in fade-in zoom-in duration-700">
              <h3 className="text-4xl md:text-7xl font-black rainbow-text uppercase underline decoration-double">
                PER {target}
              </h3>
              <div className="bg-white p-4 md:p-8 border-4 md:border-8 border-black shadow-[10px_10px_0_rgba(0,0,0,1)] md:shadow-[15px_15px_0_rgba(0,0,0,1)] -rotate-1">
                <p className="text-2xl md:text-4xl leading-relaxed text-black font-bold italic">
                  {target === 'MARIA' 
                    ? "Mariaclara, sei il mio cuore. ti donerei un rene, un polmone, i miei SCARTI. in questo giorno di merda, se pensi di non avere nessuno, sappi che hai me."
                    : "Mauro, la tua capacità di sparare boiate è pari solo alla tua ignoranza stilistica, ed è per questo che sei indispensabile."}
                </p>
              </div>
              <div className="pt-4 md:pt-12">
                <button 
                  onClick={() => setView('ARGENTINA')}
                  className="win95-button text-xl md:text-2xl px-6 py-4 md:py-8 text-black bg-cyan-400 hover:bg-cyan-200 border-4 border-black glitter-bg shadow-xl w-full md:w-auto"
                >
                  CLICCA QUI 🦶
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {view === 'ARGENTINA' && (
        <ArgentinaPage onNext={() => setView('BERLIN')} />
      )}

      {view === 'BERLIN' && (
        <BerlinPage onNext={() => setView('FINAL')} />
      )}

      {view === 'FINAL' && (
        <FinalPage onReset={reset} />
      )}

      <div className="fixed top-4 left-4 text-2xl md:text-3xl animate-bounce z-50">💥</div>
      <div className="fixed top-4 right-4 text-2xl md:text-3xl animate-spin z-50">🌀</div>
      <div className="fixed bottom-20 left-4 text-2xl md:text-3xl animate-pulse z-50 hidden md:block">🦶</div>
      <div className="fixed bottom-20 right-4 text-2xl md:text-3xl shake z-50 hidden md:block">💅</div>

      <div className="fixed bottom-4 left-4 bg-black text-green-400 p-1 border border-green-400 text-[8px] md:text-[10px] z-50">
        IP: 192.168.1.1
      </div>
      <div className="fixed bottom-4 right-4 text-[8px] md:text-xs bg-black text-yellow-400 p-1 md:p-2 border border-yellow-400 z-50">
        DISAGIO 2004 ©
      </div>
    </div>
  );
}
