import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Cpu, Terminal, Zap, Info } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col p-4 md:p-8 lg:p-12 selection:bg-cyan-500/30">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
            <Cpu className="text-black w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white italic tracking-tighter uppercase flex items-center gap-2">
              NEON <span className="text-cyan-400">RHYTHM</span> SNAKE
            </h1>
            <div className="flex items-center gap-2 text-zinc-500 font-mono text-[10px] uppercase tracking-widest">
              <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-500" /> System Active</span>
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              <span>v1.0.42_STABLE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setShowInfo(!showInfo)}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors uppercase font-mono text-xs tracking-widest border-b border-zinc-800 pb-1"
          >
            <Info className="w-4 h-4" /> Operations Manual
          </button>
          <div className="hidden md:flex flex-col items-end">
             <span className="text-zinc-600 font-mono text-[10px] uppercase tracking-[0.2em]">Data Stream</span>
             <span className="text-white font-mono text-xs">ENCRYPTED // BYPASS_OFF</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Music Player */}
        <div className="lg:col-span-4 h-full">
           <MusicPlayer />
        </div>

        {/* Center/Right Column: Snake Game */}
        <div className="lg:col-span-8 h-full glass-panel relative p-8 flex flex-col items-center justify-center border-2 border-zinc-800/50">
          <div className="absolute top-4 left-4 flex items-center gap-2 opacity-50">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-[10px] font-mono uppercase text-zinc-400">game_engine_init.sys</span>
          </div>
          
          <SnakeGame />

          <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-30">
            <span className="text-[10px] font-mono uppercase text-zinc-500 italic">Rendered via @antigravity-kernel</span>
          </div>
        </div>
      </main>

      {/* Info Overlay */}
      {showInfo && (
        <motion.div 
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setShowInfo(false)}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="max-w-md w-full glass-panel p-8 border-cyan-500/30"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-2xl font-black text-cyan-400 uppercase italic mb-4">Operations Manual</h2>
            <div className="space-y-4 text-zinc-300 font-sans leading-relaxed">
              <section>
                <h3 className="text-xs uppercase font-bold text-white mb-1 tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" /> Navigation
                </h3>
                <p className="text-sm">Use <span className="text-cyan-400 font-mono">Arrow Keys</span> to navigate the snake through the data matrix. Avoid border collisions and self-intersection.</p>
              </section>
              <section>
                <h3 className="text-xs uppercase font-bold text-white mb-1 tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-pink-500 rounded-full" /> Objective
                </h3>
                <p className="text-sm">Consume <span className="text-pink-500 font-mono">pink data points</span> to score and increase system throughput (speed). High scores are logged to secure local storage.</p>
              </section>
              <section>
                <h3 className="text-xs uppercase font-bold text-white mb-1 tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full" /> Audio Control
                </h3>
                <p className="text-sm">Select tracks via the left console. Audio latency is managed by the browser kernel. Spacebar toggles both audio and game state.</p>
              </section>
            </div>
            <button 
              onClick={() => setShowInfo(false)}
              className="w-full mt-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg transition-colors uppercase tracking-widest text-xs"
            >
              Close Manual
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Footer Branding */}
      <footer className="mt-12 flex justify-between items-center text-[10px] text-zinc-600 font-mono uppercase tracking-[0.3em]">
        <span>© 2026 NEON_RHYTHM_LABS</span>
        <div className="flex gap-4">
          <span className="hover:text-cyan-400 transition-colors cursor-help">Safety_Protocol</span>
          <span className="hover:text-pink-400 transition-colors cursor-help">Dev_Log</span>
          <span className="hover:text-purple-400 transition-colors cursor-help">Kernel_Halt</span>
        </div>
      </footer>
    </div>
  );
}
