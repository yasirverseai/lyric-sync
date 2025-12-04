import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { PlayerControls } from './components/PlayerControls';
import { LyricsDisplay } from './components/LyricsDisplay';
import { parseLrc } from './utils/parser';
import { LyricLine } from './types';
import { ArrowLeft, Music4 } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'upload' | 'player'>('upload');
  
  // File state
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [lyricsFile, setLyricsFile] = useState<File | null>(null);
  
  // Player state
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [syncOffset, setSyncOffset] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  // Parse lyrics when file changes
  useEffect(() => {
    if (lyricsFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text) {
          const parsed = parseLrc(text);
          setLyrics(parsed);
        }
      };
      reader.readAsText(lyricsFile);
    }
  }, [lyricsFile]);

  // Set up audio source
  useEffect(() => {
    if (audioFile) {
      const url = URL.createObjectURL(audioFile);
      setAudioSrc(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [audioFile]);

  // Handle Keyboard Shortcuts
  useEffect(() => {
    if (view !== 'player') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input (though we have none yet)
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch(e.code) {
        case 'Space':
          e.preventDefault();
          togglePlayPause();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (audioRef.current) handleSeek(audioRef.current.currentTime - 5);
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (audioRef.current) handleSeek(audioRef.current.currentTime + 5);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view, isPlaying]); // Deps needed for closure freshness if togglePlayPause wasn't using refs internally (it uses refs, but isPlaying state is used elsewhere)

  const handleStart = () => {
    if (audioFile && lyricsFile) {
      setView('player');
      setTimeout(() => {
        audioRef.current?.play().catch(e => console.error("Auto-play prevented", e));
      }, 500);
    }
  };

  const togglePlayPause = useCallback(() => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
      // isPlaying state is updated via onPlay/onPause events
    }
  }, []);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      // Clamp time
      const newTime = Math.max(0, Math.min(time, duration || 100000));
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
        audioRef.current.pause();
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setSyncOffset(0);
    setView('upload');
    setAudioFile(null);
    setLyricsFile(null);
    setLyrics([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc || undefined}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {view === 'upload' ? (
        <FileUpload 
          audioFile={audioFile}
          lyricsFile={lyricsFile}
          onAudioSelected={setAudioFile}
          onLyricsSelected={setLyricsFile}
          onStart={handleStart}
        />
      ) : (
        <div className="relative flex flex-col h-screen overflow-hidden bg-slate-950">
           {/* Dynamic Background */}
           <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
             <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[4000ms]" />
             <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-600/20 rounded-full blur-[100px] mix-blend-screen animate-pulse duration-[7000ms]" />
           </div>

          {/* Header */}
          <div className="absolute top-0 left-0 right-0 p-6 z-40 flex items-center justify-between pointer-events-none">
            <button 
              onClick={handleReset}
              className="pointer-events-auto group flex items-center gap-2 text-slate-400 hover:text-white transition-all bg-black/20 hover:bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 hover:border-white/10"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">New Song</span>
            </button>
            
            <div className="hidden md:flex items-center gap-2 opacity-50">
               <Music4 size={16} />
               <span className="text-xs font-bold tracking-[0.2em] uppercase">LyricSync</span>
            </div>
          </div>

          {/* Main Lyrics Area */}
          <main className="flex-1 flex relative h-full z-10">
            <LyricsDisplay 
              lyrics={lyrics} 
              currentTime={currentTime} 
              onLineClick={handleSeek}
              syncOffset={syncOffset}
            />
          </main>

          {/* Controls */}
          <PlayerControls 
            isPlaying={isPlaying}
            onPlayPause={togglePlayPause}
            currentTime={currentTime}
            duration={duration}
            onSeek={handleSeek}
            title={audioFile?.name.replace(/\.[^/.]+$/, "")}
            volume={volume}
            onVolumeChange={handleVolumeChange}
            syncOffset={syncOffset}
            onSyncOffsetChange={setSyncOffset}
          />
        </div>
      )}
    </div>
  );
};

export default App;