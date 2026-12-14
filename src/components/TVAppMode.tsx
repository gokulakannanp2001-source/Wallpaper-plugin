import React, { useState, useEffect } from 'react';
import { WallpaperItem, WallpaperSettings } from '../types';
import { Tv, Play, Pause, ChevronLeft, ChevronRight, Settings, Sparkles, RefreshCw } from 'lucide-react';

interface TVAppModeProps {
  wallpapers: WallpaperItem[];
  settings: WallpaperSettings;
}

export const TVAppMode: React.FC<TVAppModeProps> = ({ wallpapers, settings }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(false);

  const current = wallpapers[currentIndex] || wallpapers[0];

  useEffect(() => {
    if (!isPlaying || wallpapers.length === 0) return;
    const intervalTime = (settings.rotationInterval || 60) * 1000;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % wallpapers.length);
    }, intervalTime);
    return () => clearInterval(timer);
  }, [isPlaying, wallpapers, settings.rotationInterval]);

  // Keyboard navigation for Android TV D-pad remotes
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'MediaTrackNext') {
        setCurrentIndex(prev => (prev + 1) % wallpapers.length);
        setShowControls(true);
      } else if (e.key === 'ArrowLeft' || e.key === 'MediaTrackPrevious') {
        setCurrentIndex(prev => (prev - 1 + wallpapers.length) % wallpapers.length);
        setShowControls(true);
      } else if (e.key === 'Enter' || e.key === 'MediaPlayPause') {
        setIsPlaying(prev => !prev);
        setShowControls(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [wallpapers.length]);

  if (!current) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p>Loading CineWall TV App...</p>
      </div>
    );
  }

  return (
    <div
      className="relative w-screen h-screen overflow-hidden bg-black select-none cursor-pointer"
      onMouseMove={() => setShowControls(true)}
      onClick={() => setShowControls(prev => !prev)}
    >
      {/* Full-Screen Landscape Movie Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-100"
        style={{ backgroundImage: `url(${current.backdropUrl})` }}
      />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

      {/* Top-Leftmost Corner: Small Movie Title Badge */}
      {settings.showTitleBadge && (
        <div className="absolute top-4 left-4 z-20 pointer-events-none animate-fade-in">
          <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/15 shadow-2xl">
            <h1 className="text-xs font-semibold text-white tracking-wide">
              {current.title}
            </h1>
          </div>
        </div>
      )}

      {/* On-screen Remote Control Overlay (Toggled on click / D-pad press) */}
      {showControls && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-between p-12 text-white z-30 transition-opacity">
          <div className="text-center">
            <span className="px-3 py-1 rounded-full bg-purple-600/30 border border-purple-500/40 text-purple-300 text-xs font-semibold">
              CineWall TV App Mode
            </span>
            <h2 className="text-4xl font-extrabold mt-2">{current.title}</h2>
            <p className="text-sm text-gray-300 max-w-xl mx-auto mt-2">{current.overview}</p>
          </div>

          <div className="flex items-center space-x-6 bg-white/10 backdrop-blur-xl px-8 py-4 rounded-3xl border border-white/20 shadow-2xl">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(prev => (prev - 1 + wallpapers.length) % wallpapers.length);
              }}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(prev => !prev);
              }}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 px-6 py-3 rounded-2xl font-bold transition-all"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isPlaying ? 'Pause Slideshow' : 'Play Slideshow'}</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(prev => (prev + 1) % wallpapers.length);
              }}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-xs text-gray-400">
            Use TV Remote D-pad (Left/Right) to change posters • OK/Center to Pause/Play
          </div>
        </div>
      )}
    </div>
  );
};
