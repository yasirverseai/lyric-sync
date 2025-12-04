import { LyricLine } from '../types';

export const parseLrc = (lrcString: string): LyricLine[] => {
  const lines = lrcString.split('\n');
  const lyrics: LyricLine[] = [];
  // Regex to match timestamps like [00:12.34] or [00:12]
  const timeRegex = /\[(\d{2}):(\d{2}(?:\.\d{2,3})?)\]/g;

  lines.forEach(line => {
    // Find all timestamps in the line (some LRC files condense repeated lines)
    const matches = [...line.matchAll(timeRegex)];
    if (matches.length > 0) {
      // Extract the text part (remove all timestamps)
      const text = line.replace(timeRegex, '').trim();
      
      // Create an entry for each timestamp found
      matches.forEach(match => {
        const minutes = parseInt(match[1], 10);
        const seconds = parseFloat(match[2]);
        const time = minutes * 60 + seconds;
        
        // Only add if there is text or it's a significant blank line
        // We'll allow empty strings as they might represent instrumental breaks
        lyrics.push({ time, text });
      });
    }
  });

  // Sort by time to ensure correct order
  return lyrics.sort((a, b) => a.time - b.time);
};

export const formatTime = (time: number): string => {
  if (isNaN(time)) return '0:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};