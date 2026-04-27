import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SONGS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "SynthAI Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "cyan"
  },
  {
    id: 2,
    title: "Digital Horizon",
    artist: "RhythmBot v2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    color: "pink"
  },
  {
    id: 3,
    title: "Vector Drift",
    artist: "DeepWave 80s",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
    color: "purple"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = SONGS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback blocked:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % SONGS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + SONGS.length) % SONGS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setProgress(value);
    if (audioRef.current) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full h-full flex flex-col glass-panel p-6 relative overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex-1 flex flex-col items-center justify-center gap-6 z-10">
        {/* Album Art / Visualizer */}
        <div className="relative w-48 h-48">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className={`w-full h-full rounded-full border-4 flex items-center justify-center bg-black/40 backdrop-blur-md relative
              ${currentTrack.color === 'cyan' ? 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.3)]' : 
                currentTrack.color === 'pink' ? 'border-pink-500 shadow-[0_0_30px_rgba(236,72,153,0.3)]' : 
                'border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.3)]'}
            `}
          >
            <Disc className={`w-32 h-32 opacity-20 ${currentTrack.color === 'cyan' ? 'text-cyan-500' : currentTrack.color === 'pink' ? 'text-pink-500' : 'text-purple-500'}`} />
            <div className="absolute inset-0 flex items-center justify-center">
              <Music2 className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          
          {/* Animated rings when playing */}
          <AnimatePresence>
            {isPlaying && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                className={`absolute inset-0 rounded-full border-2 ${currentTrack.color === 'cyan' ? 'border-cyan-500' : currentTrack.color === 'pink' ? 'border-pink-500' : 'border-purple-500'}`}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Track Info */}
        <div className="text-center">
          <motion.h3 
            key={currentTrack.title}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-2xl font-black text-white uppercase tracking-tight"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={currentTrack.artist}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 font-mono text-sm uppercase tracking-widest mt-1"
          >
            {currentTrack.artist}
          </motion.p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-6 z-10">
        {/* Progress Bar */}
        <div className="w-full px-2">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
        </div>

        <div className="flex items-center justify-between px-4">
          <div className="flex items-center gap-2 group">
             <Volume2 className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400" />
             <input 
               type="range" 
               min="0" 
               max="1" 
               step="0.01" 
               value={volume} 
               onChange={(e) => setVolume(parseFloat(e.target.value))}
               className="w-20 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-zinc-500 group-hover:accent-cyan-400"
             />
          </div>

          <div className="flex items-center gap-6">
            <button onClick={handlePrev} className="text-zinc-400 hover:text-white transition-colors">
              <SkipBack className="w-6 h-6" />
            </button>
            <button 
              onClick={togglePlay}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all transform active:scale-90 shadow-lg
                ${currentTrack.color === 'cyan' ? 'bg-cyan-500 hover:bg-cyan-400 shadow-cyan-500/20' : 
                  currentTrack.color === 'pink' ? 'bg-pink-500 hover:bg-pink-400 shadow-pink-500/20' : 
                  'bg-purple-500 hover:bg-purple-400 shadow-purple-500/20'}
              `}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-black fill-black" />
              ) : (
                <Play className="w-6 h-6 text-black fill-black ml-1" />
              )}
            </button>
            <button onClick={handleNext} className="text-zinc-400 hover:text-white transition-colors">
              <SkipForward className="w-6 h-6" />
            </button>
          </div>

          <div className="w-20" /> {/* Spacer for balance */}
        </div>
      </div>

      {/* Decorative BG pattern */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full" />
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-pink-500/5 blur-[100px] rounded-full" />
    </div>
  );
}
