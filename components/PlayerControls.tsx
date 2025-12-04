import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Volume1, Clock } from 'lucide-react';
import { formatTime } from '../utils/parser';

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  title?: string;
  volume: number;
  onVolumeChange: (val: number) => void;
  syncOffset: number;
  onSyncOffsetChange: (val: number) => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeek,
  title,
  volume,
  onVolumeChange,
  syncOffset,
  onSyncOffsetChange
}) => {
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSeek(Number(e.target.value));
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const VolumeIcon = () => {
    if (volume === 0) return <VolumeX size={18} />;
    if (volume < 0.5) return <Volume1 size={18} />;
    return <Volume2 size={18} />;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-2xl border-t border-white/5 p-4 pb-6 z-50">
      <div className="max-w-5xl mx-auto flex flex-col gap-3">
        {/* Progress Bar */}
        <div className="flex items-center gap-3 w-full group select-none">
          <span className="text-xs text-slate-400 font-mono w-10 text-right">{formatTime(currentTime)}</span>
          <div className="relative flex-1 h-2 bg-slate-800 rounded-full flex items-center cursor-pointer group-hover:h-3 transition-all duration-300">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step="0.01"
              value={currentTime}
              onChange={handleSeek}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            {/* Track background */}
            <div className="absolute top-0 left-0 w-full h-full bg-slate-800/50 rounded-full" />
            
            {/* Progress fill */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full pointer-events-none transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(99,102,241,0.5)]" 
              style={{ width: `${progress}%` }}
            >
                {/* Thumb */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity transform scale-0 group-hover:scale-100 duration-200" />
            </div>
          </div>
          <span className="text-xs text-slate-400 font-mono w-10">{formatTime(duration)}</span>
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between mt-1">
          
          {/* Left: Sync Controls */}
          <div className="flex-1 flex items-center gap-4">
             <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-lg p-1.5 px-3">
                <Clock size={14} className="text-slate-400" />
                <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Sync: {syncOffset > 0 ? '+' : ''}{syncOffset.toFixed(1)}s</span>
                <div className="flex gap-1 ml-1">
                  <button 
                    onClick={() => onSyncOffsetChange(syncOffset - 0.1)}
                    className="w-5 h-5 flex items-center justify-center bg-slate-700 hover:bg-slate-600 rounded text-[10px] text-white transition-colors"
                    title="Delay Lyrics (-0.1s)"
                  >-</button>
                  <button 
                    onClick={() => onSyncOffsetChange(syncOffset + 0.1)}
                    className="w-5 h-5 flex items-center justify-center bg-slate-700 hover:bg-slate-600 rounded text-[10px] text-white transition-colors"
                    title="Advance Lyrics (+0.1s)"
                  >+</button>
                </div>
             </div>
             <div className="md:hidden truncate">
               <h3 className="text-white font-medium text-sm truncate">{title}</h3>
             </div>
          </div>
          
          {/* Center: Playback Controls */}
          <div className="flex items-center gap-6 flex-1 justify-center">
            <button 
              className="text-slate-400 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 focus:outline-none"
              onClick={() => onSeek(Math.max(0, currentTime - 5))}
              aria-label="Rewind 5s"
              title="Rewind 5s (Left Arrow)"
            >
              <SkipBack size={24} />
            </button>
            
            <button 
              onClick={onPlayPause}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-white text-slate-950 hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-indigo-500/50 focus:outline-none"
              aria-label={isPlaying ? "Pause" : "Play"}
              title={isPlaying ? "Pause (Space)" : "Play (Space)"}
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>
            
            <button 
              className="text-slate-400 hover:text-white transition-all hover:scale-110 active:scale-95 p-2 focus:outline-none"
              onClick={() => onSeek(Math.min(duration, currentTime + 5))}
              aria-label="Forward 5s"
              title="Forward 5s (Right Arrow)"
            >
              <SkipForward size={24} />
            </button>
          </div>

          {/* Right: Volume & Title info */}
          <div className="flex-1 flex justify-end items-center gap-4">
             <div className="hidden md:block text-right mr-4 max-w-[150px]">
                <h3 className="text-white font-medium text-sm truncate leading-tight">{title || 'Unknown Track'}</h3>
                <p className="text-slate-500 text-xs truncate">Local File</p>
             </div>
             
             <div className="group flex items-center gap-2 relative">
                <button 
                  onClick={() => onVolumeChange(volume === 0 ? 1 : 0)}
                  className="text-slate-400 hover:text-white p-2 transition-colors"
                >
                  <VolumeIcon />
                </button>
                <div className="w-20 h-1 bg-slate-800 rounded-full relative cursor-pointer group-hover:w-24 transition-all">
                   <input 
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={volume}
                      onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                   />
                   <div className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full pointer-events-none" style={{ width: `${volume * 100}%` }}></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};