
import React, { useEffect, useState } from 'react';

interface Emoji {
  id: number;
  x: number;
  y: number;
  size: number;
  char: string;
  speed: number;
  rotation: number;
}

export const EmojiRain: React.FC<{ active: boolean }> = ({ active }) => {
  const [emojis, setEmojis] = useState<Emoji[]>([]);

  useEffect(() => {
    if (!active) {
      setEmojis([]);
      return;
    }

    const interval = setInterval(() => {
      setEmojis(prev => {
        const chars = ['👣', '❤️', '👣', '🔥', '🍆', '✨', '🤡'];
        const newEmoji: Emoji = {
          id: Math.random(),
          x: Math.random() * 100,
          y: -20,
          size: 30 + Math.random() * 70,
          char: chars[Math.floor(Math.random() * chars.length)],
          speed: 2 + Math.random() * 6,
          rotation: Math.random() * 360
        };
        return [...prev, newEmoji].slice(-80);
      });
    }, 150); // Faster spawning

    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    
    const animation = requestAnimationFrame(function move() {
      setEmojis(prev => prev.map(e => ({
        ...e,
        y: e.y + e.speed,
        rotation: e.rotation + (e.speed * 2)
      })).filter(e => e.y < 120));
      requestAnimationFrame(move);
    });

    return () => cancelAnimationFrame(animation);
  }, [active]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {emojis.map(e => (
        <div
          key={e.id}
          className="absolute transform -translate-x-1/2"
          style={{
            left: `${e.x}%`,
            top: `${e.y}%`,
            fontSize: `${e.size}px`,
            opacity: 0.6,
            transform: `rotate(${e.rotation}deg)`,
            filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.5))'
          }}
        >
          {e.char}
        </div>
      ))}
    </div>
  );
};
