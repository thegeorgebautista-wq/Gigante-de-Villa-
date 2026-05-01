/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  MapPin, 
  ChefHat, 
  ArrowRight,
  ArrowLeft,
  Info,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Layers,
  Sparkles
} from 'lucide-react';
import { EXTENDED_LYRICS } from './constants';

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [showIngredients, setShowIngredients] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSection = () => {
    if (currentSection < EXTENDED_LYRICS.length - 1) {
      setCurrentSection(prev => prev + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') nextSection();
      if (e.key === 'ArrowLeft') prevSection();
      if (e.key === ' ') setIsPlaying(p => !p);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection]);

  const ingredients = [
    { name: "Bolillo", desc: "Pan artesanal crujiente.", icon: <Layers className="w-5 h-5" /> },
    { name: "Pierna Horneada", desc: "Cerdo jugosa con adobo de la Villa.", icon: <Sparkles className="w-5 h-5" /> },
    { name: "Queso Fundido", desc: "Queso de rancho derretido.", icon: <Info className="w-5 h-5" /> },
    { name: "Chipotle", desc: "Picor ahumado tradicional.", icon: <Music className="w-5 h-5" /> },
  ];

  return (
    <div className="h-screen w-screen bg-dark text-white font-sans overflow-hidden relative">
      {/* Immersive Background Blurs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#ff4e00]/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] bg-[#3a1510]/40 rounded-full blur-[80px]"></div>
      </div>

      <div className="relative z-10 w-full h-full flex flex-col p-6 md:p-12">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <div className="w-4 h-4 bg-dark rotate-45"></div>
            </div>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60">Audio Archive // Villa v.01</span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-[10px] font-bold tracking-widest uppercase opacity-40">
            <span>Extended Mix</span>
            <span>Villa de Tezontepec</span>
            <span>24-bit / 96kHz</span>
          </div>
        </header>

        {/* Content Grid */}
        <div className="flex-1 grid grid-cols-12 gap-8 md:gap-12 min-h-0">
          {/* Left: Lyrics Viewer */}
          <div className="col-span-12 lg:col-span-7 flex flex-col min-h-0">
            <div className="mb-4">
              <span className="text-[10px] uppercase tracking-widest opacity-40 font-mono">Current Stream // {EXTENDED_LYRICS[currentSection].title || 'Narrative'}</span>
            </div>
            
            <div className="flex-1 overflow-hidden relative [mask-image:linear-gradient(to_bottom,transparent_0%,black_15%,black_85%,transparent_100%)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSection}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8 py-12"
                >
                  {/* Previous line preview */}
                  {currentSection > 0 && (
                    <p className="text-2xl md:text-3xl font-serif italic opacity-10 leading-relaxed line-clamp-1">
                      {EXTENDED_LYRICS[currentSection - 1].lines[EXTENDED_LYRICS[currentSection - 1].lines.length - 1]}
                    </p>
                  )}

                  {/* Active Lines */}
                  <div className="relative">
                    <div className="absolute -left-4 md:-left-8 top-0 bottom-0 w-1 bg-primary shadow-[0_0_15px_#f27d26]"></div>
                    <div className="space-y-4">
                      {EXTENDED_LYRICS[currentSection].lines.map((line, i) => (
                        <motion.p
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className={`text-3xl md:text-5xl lg:text-6xl font-serif italic leading-tight ${
                            EXTENDED_LYRICS[currentSection].type === 'chorus' ? 'text-primary' : 'text-white'
                          }`}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>
                  </div>

                  {/* Next line preview */}
                  {currentSection < EXTENDED_LYRICS.length - 1 && (
                    <p className="text-2xl md:text-3xl font-serif italic opacity-10 leading-relaxed line-clamp-1">
                      {EXTENDED_LYRICS[currentSection + 1].lines[0]}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Visualization & Mini-Player */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square w-full bg-surface border border-border backdrop-blur-xl rounded-2xl flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
              
              {/* Abstract Torta Representation */}
              <motion.div 
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-48 h-32 md:w-64 md:h-40 bg-primary rounded-[100px] shadow-[0_0_50px_rgba(242,125,38,0.3)] relative flex items-center justify-center"
              >
                 <div className="w-full h-2 bg-dark/20 absolute top-1/2 -translate-y-1/2"></div>
                 <div className="w-full h-2 bg-dark/10 absolute top-[40%] -translate-y-1/2"></div>
                 <ChefHat className="w-12 h-12 text-dark opacity-40" />
              </motion.div>

              <div className="absolute bottom-6 left-6">
                <h2 className="text-xl md:text-2xl font-bold mb-1">La Gigante de Villa</h2>
                <p className="text-xs md:text-sm opacity-60 tracking-wide">Tradición de Tezontepec • 2024</p>
              </div>
              
              <button 
                onClick={() => setShowIngredients(true)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-lg border border-white/10 backdrop-blur-md transition-all"
              >
                <Info className="w-5 h-5 text-white/50" />
              </button>
            </motion.div>

            {/* Controls */}
            <div className="bg-surface border border-border rounded-2xl p-6 backdrop-blur-md">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-6">
                  <button onClick={prevSection} disabled={currentSection === 0} className="disabled:opacity-20 transition-opacity">
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button onClick={() => setIsPlaying(!isPlaying)} className="hover:scale-110 transition-transform">
                    {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white translate-x-0.5" />}
                  </button>
                  <button onClick={nextSection} disabled={currentSection === EXTENDED_LYRICS.length - 1} className="disabled:opacity-20 transition-opacity">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
                <div className="text-[10px] font-mono opacity-60">
                  <span>0{currentSection + 1}:00</span> / <span className="text-primary">0{EXTENDED_LYRICS.length}:00</span>
                </div>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={false}
                  animate={{ width: `${((currentSection + 1) / EXTENDED_LYRICS.length) * 100}%` }}
                  className="h-full bg-primary relative"
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_white]"></div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <footer className="mt-12 pt-6 border-t border-white/5 flex flex-wrap justify-between items-center gap-6">
          <div className="flex gap-8 md:gap-12 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex flex-col min-w-max">
              <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 mb-1">Tradición</span>
              <span className="text-xs font-medium">Villa de Tezontepec</span>
            </div>
            <div className="flex flex-col min-w-max">
              <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 mb-1">Evento</span>
              <span className="text-xs font-medium italic">1 de Mayo - Día del Tortero</span>
            </div>
            <div className="flex flex-col min-w-max">
              <span className="text-[8px] uppercase tracking-[0.2em] opacity-40 mb-1">Clima</span>
              <span className="text-xs font-medium">Sazón de Hidalgo</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-1 h-8 items-end">
              {[...Array(5)].map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: isPlaying ? [8, 20, 12, 28, 10][i] : 4 }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", delay: i * 0.1 }}
                  className="w-1 bg-primary opacity-60"
                />
              ))}
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">Sabor Activo</span>
          </div>
        </footer>
      </div>

      {/* Ingredients Modal (Themed) */}
      <AnimatePresence>
        {showIngredients && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setShowIngredients(false)}
          >
             <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-surface border border-border p-8 md:p-12 rounded-3xl max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-bold text-primary">Anatomía del Sabor</h3>
                <button onClick={() => setShowIngredients(false)} className="opacity-40 hover:opacity-100 uppercase text-[10px] tracking-widest">Cerrar</button>
              </div>
              <div className="grid gap-4">
                {ingredients.map((ing) => (
                  <div key={ing.name} className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/5">
                    <div className="p-2 bg-primary/10 rounded text-primary">{ing.icon}</div>
                    <div>
                      <h4 className="font-bold text-lg">{ing.name}</h4>
                      <p className="text-sm opacity-60 italic">{ing.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-4 text-xs opacity-40">
                <MapPin className="w-4 h-4" />
                <span>Ubicación: Plaza Principal, Villa de Tezontepec</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

