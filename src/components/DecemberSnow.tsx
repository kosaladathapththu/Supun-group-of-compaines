import { useEffect, useState, type CSSProperties } from 'react';
import './DecemberSnow.css';

const flakes = Array.from({ length: 48 }, (_, index) => ({
  left: `${((index * 37) % 101)}%`,
  '--snow-size': `${3 + (index % 5)}px`,
  '--snow-duration': `${10 + (index % 11)}s`,
  '--snow-delay': `${-(index % 21)}s`,
  '--snow-drift': `${((index * 17) % 121) - 60}px`,
  '--snow-opacity': 0.35 + (index % 5) * 0.12,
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
        <span key={index} className="december-snow__flake" style={style} />
      ))}
    </div>
  );
}
