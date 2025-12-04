import React, { useEffect, useRef } from 'react';
import { LyricLine } from '../types';

interface LyricsDisplayProps {
  lyrics: LyricLine[];
  currentTime: number;
  onLineClick?: (time: number) => void;
  syncOffset: number;
}

export const LyricsDisplay: React.FC<LyricsDisplayProps> = ({ lyrics, currentTime, onLineClick, syncOffset }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLDivElement | null)[]>([]);

  // Calculate the effective time including offset
  const effectiveTime = currentTime + syncOffset;

  // Find active index based on effective time
  const activeIndex = lyrics.findIndex((line, index) => {
    const nextLine = lyrics[index + 1];
    return effectiveTime >= line.time && (!nextLine || effectiveTime < nextLine.time);
  });

  // Scroll active line into view
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (activeIndex !== -1) {
      const activeLine = linesRef.current[activeIndex];
      
      if (activeLine) {
        // Calculate dimensions to center the element
        const containerHeight = container.clientHeight;
        const lineTop = activeLine.offsetTop;
        const lineHeight = activeLine.clientHeight;
        
        // Calculate target scroll position centered
        const targetScrollTop = lineTop - (containerHeight / 2) + (lineHeight / 2);
        
        container.scrollTo({
          top: targetScrollTop,
          behavior: 'smooth'
        });
      }
    } else if (lyrics.length > 0 && effectiveTime < lyrics[0].time) {
       // Scroll to top if before first lyric
       container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeIndex, lyrics, effectiveTime]); // Depend on effectiveTime indirectly via activeIndex

  // Empty state
  if (lyrics.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-500 h-full animate-pulse">
        <p>No lyrics loaded</p>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="flex-1 w-full h-full overflow-y-auto no-scrollbar relative scroll-smooth"
    >
      <div className="py-[50vh] transition-all">
        <div className="max-w-4xl mx-auto flex flex-col gap-6 px-6 text-center">
          {lyrics.map((line, index) => {
            const isActive = index === activeIndex;
            const isPast = index < activeIndex;
            
            return (
              <div 
                key={`${index}-${line.time}`}
                ref={el => { linesRef.current[index] = el }}
                className={`
                  transition-all duration-700 leading-loose ease-out cursor-pointer select-none rounded-xl py-4 px-6
                  transform origin-center
                  ${isActive 
                    ? 'scale-110 opacity-100 blur-none z-10' 
                    : 'scale-95 opacity-30 blur-[1px] hover:opacity-60 hover:blur-none hover:scale-100'
                  }
                `}
                onClick={() => onLineClick && onLineClick(line.time)}
              >
                <p className={`
                  text-2xl md:text-5xl md:leading-loose font-bold transition-all duration-500
                  ${isActive 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-slate-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                    : isPast ? 'text-slate-500' : 'text-slate-600'
                  }
                `}>
                  {line.text || "•••"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};