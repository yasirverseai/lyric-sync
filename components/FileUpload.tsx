import React, { ChangeEvent, useState, DragEvent } from 'react';
import { Upload, Music, FileText, CheckCircle2 } from 'lucide-react';

interface FileUploadProps {
  onAudioSelected: (file: File) => void;
  onLyricsSelected: (file: File) => void;
  audioFile: File | null;
  lyricsFile: File | null;
  onStart: () => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ 
  onAudioSelected, 
  onLyricsSelected, 
  audioFile, 
  lyricsFile,
  onStart 
}) => {
  const [dragActiveAudio, setDragActiveAudio] = useState(false);
  const [dragActiveLyrics, setDragActiveLyrics] = useState(false);

  const handleDrag = (e: DragEvent<HTMLDivElement>, type: 'audio' | 'lyrics', active: boolean) => {
    e.preventDefault();
    e.stopPropagation();
    if (type === 'audio') setDragActiveAudio(active);
    else setDragActiveLyrics(active);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, type: 'audio' | 'lyrics') => {
    e.preventDefault();
    e.stopPropagation();
    if (type === 'audio') setDragActiveAudio(false);
    else setDragActiveLyrics(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      if (type === 'audio') onAudioSelected(e.dataTransfer.files[0]);
      else onLyricsSelected(e.dataTransfer.files[0]);
    }
  };

  const handleAudioChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onAudioSelected(e.target.files[0]);
    }
  };

  const handleLyricsChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onLyricsSelected(e.target.files[0]);
    }
  };

  const isReady = audioFile && lyricsFile;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-slate-950 text-slate-100 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-indigo-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-emerald-500/10 rounded-full blur-[100px]" />

      <div className="max-w-md w-full space-y-8 z-10">
        <div className="text-center space-y-2">
          <h1 className="text-5xl leading-loose font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400 mb-2">LyricSync</h1>
          <p className="text-slate-400 text-lg">Drop your beats and rhymes to start.</p>
        </div>

        <div className="space-y-4">
          {/* Audio Upload */}
          <div 
            className={`relative group border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ease-out
              ${dragActiveAudio ? 'border-emerald-400 bg-emerald-500/20 scale-[1.02]' : ''}
              ${audioFile ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-800 hover:border-slate-600 hover:bg-slate-900/50'}
            `}
            onDragEnter={(e) => handleDrag(e, 'audio', true)}
            onDragLeave={(e) => handleDrag(e, 'audio', false)}
            onDragOver={(e) => handleDrag(e, 'audio', true)}
            onDrop={(e) => handleDrop(e, 'audio')}
          >
            <input 
              type="file" 
              accept="audio/*" 
              onChange={handleAudioChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center gap-3">
              <div className={`p-4 rounded-full transition-colors duration-300 ${audioFile ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-emerald-400'}`}>
                {audioFile ? <CheckCircle2 size={28} /> : <Music size={28} />}
              </div>
              <div className="text-center">
                <p className={`font-semibold text-lg ${audioFile ? 'text-emerald-400' : 'text-slate-200'}`}>
                  {audioFile ? audioFile.name : 'Audio File'}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {audioFile ? 'File ready' : 'Drag & drop or click to upload'}
                </p>
              </div>
            </div>
          </div>

          {/* Lyrics Upload */}
          <div 
            className={`relative group border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ease-out
              ${dragActiveLyrics ? 'border-indigo-400 bg-indigo-500/20 scale-[1.02]' : ''}
              ${lyricsFile ? 'border-indigo-500/50 bg-indigo-500/5' : 'border-slate-800 hover:border-slate-600 hover:bg-slate-900/50'}
            `}
            onDragEnter={(e) => handleDrag(e, 'lyrics', true)}
            onDragLeave={(e) => handleDrag(e, 'lyrics', false)}
            onDragOver={(e) => handleDrag(e, 'lyrics', true)}
            onDrop={(e) => handleDrop(e, 'lyrics')}
          >
            <input 
              type="file" 
              accept=".lrc,.txt" 
              onChange={handleLyricsChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center gap-3">
              <div className={`p-4 rounded-full transition-colors duration-300 ${lyricsFile ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-indigo-400'}`}>
                {lyricsFile ? <CheckCircle2 size={28} /> : <FileText size={28} />}
              </div>
              <div className="text-center">
                <p className={`font-semibold text-lg ${lyricsFile ? 'text-indigo-400' : 'text-slate-200'}`}>
                  {lyricsFile ? lyricsFile.name : 'Lyrics File (.lrc)'}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {lyricsFile ? 'File ready' : 'Drag & drop or click to upload'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={onStart}
          disabled={!isReady}
          className={`
            w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 transform
            ${isReady 
              ? 'bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white shadow-xl shadow-indigo-500/20 translate-y-0 opacity-100 scale-100 cursor-pointer' 
              : 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-80 scale-[0.98]'
            }
          `}
        >
          <Upload size={20} />
          <span>Launch Player</span>
        </button>
      </div>
    </div>
  );
};