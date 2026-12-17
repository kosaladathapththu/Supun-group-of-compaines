import { useEffect, useState, type CSSProperties } from 'react';
import './DecemberSnow.css';

const flakes = Array.from({ length: 64 }, (_, index) => ({
  left: `${((index * 37) % 101)}%`,
  '--snow-size': `${12 + ((index * 7) % 15)}px`,
  '--snow-duration': `${14 + (index % 13)}s`,
  '--snow-delay': `${-((index * 11) % 29)}s`,
  '--snow-drift': `${((index * 17) % 121) - 60}px`,
  '--snow-opacity': 0.55 + (index % 5) * 0.1,
  '--snow-turn': `${index % 2 === 0 ? 180 : -180}deg`,
}) as CSSProperties);

export default function DecemberSnow() {
  const [isDecember, setIsDecember] = useState(() => new Date().getMonth() === 11);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const updateSeason = () => {
      clearTimeout(timer);
      const now = new Date();
      setIsDecember(now.getMonth() === 11);
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      timer = setTimeout(updateSeason, midnight.getTime() - now.getTime());
    };
    updateSeason();
    window.addEventListener('focus', updateSeason);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', updateSeason);
    };
  }, []);

  if (!isDecember) return null;

  return (
    <div className="december-snow" aria-hidden="true">
      {flakes.map((style, index) => (
        <span key={index} className="december-snow__flake" style={style}>
          <svg viewBox="0 0 32 32" fill="none" focusable="false">
            <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <path
                  key={angle}
                  d="M16 16V2 M12 6L16 10L20 6 M12.5 11L16 14.5L19.5 11"
                  transform={`rotate(${angle} 16 16)`}
                />
              ))}
            </g>
          </svg>
        </span>
      ))}
    </div>
  );
}
