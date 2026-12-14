import React, { useState } from 'react';
import { WallpaperItem, WallpaperSettings } from '../types';
import { Tv, RefreshCw } from 'lucide-react';

interface TVPreviewProps {
  wallpapers: WallpaperItem[];
  currentWallpaper: WallpaperItem | null;
  onSelectWallpaper: (wallpaper: WallpaperItem) => void;
  settings: WallpaperSettings;
  onUpdateSettings: (settings: WallpaperSettings) => void;
}

export const TVPreview: React.FC<TVPreviewProps> = ({
  wallpapers,
  currentWallpaper,
  onSelectWallpaper,
  settings,
  onUpdateSettings
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleNext = () => {
    if (wallpapers.length === 0) return;
    const nextIdx = (selectedIndex + 1) % wallpapers.length;
    setSelectedIndex(nextIdx);
    onSelectWallpaper(wallpapers[nextIdx]);
  };

  const activeBg = currentWallpaper?.backdropUrl || wallpapers[0]?.backdropUrl || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop';
  const activeTitle = currentWallpaper?.title || wallpapers[0]?.title || 'Featured Movie';

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Tv className="w-6 h-6 text-purple-400" />
            <span>Projectivy Launcher TV Simulator</span>
          </h2>
          <p className="text-gray-400 text-sm">
            Showing only the movie poster and title in full-screen landscape.
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-white/5 p-2 rounded-2xl border border-white/10">
          <button
            onClick={handleNext}
            className="flex items-center space-x-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Next Poster</span>
          </button>
        </div>
      </div>

      {/* TV Screen Container */}
      <div className="relative aspect-video w-full rounded-3xl overflow-hidden border-4 border-gray-800 shadow-2xl bg-black group">
        {/* Full Screen Landscape Poster / Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{
            backgroundImage: `url(${activeBg})`,
          }}
        />

        {/* Movie Title at Top-Leftmost Corner, 50% smaller */}
        {settings.showTitleBadge && (
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <div className="bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-white/15 shadow-xl">
              <h1 className="text-xs font-semibold text-white tracking-wide">
                {activeTitle}
              </h1>
            </div>
          </div>
        )}
      </div>

      {/* Quick Poster Switcher */}
      <div className="mt-8">
        <h3 className="text-sm font-bold text-gray-300 mb-3">Quick Poster Switcher</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {wallpapers.slice(0, 6).map(w => (
            <div
              key={w.id}
              onClick={() => onSelectWallpaper(w)}
              className={`relative aspect-video rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                currentWallpaper?.id === w.id ? 'border-purple-500 scale-105 shadow-lg shadow-purple-500/25' : 'border-white/10 hover:border-white/30 opacity-70 hover:opacity-100'
              }`}
            >
              <img src={w.backdropUrl} alt={w.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-end p-2">
                <span className="text-[10px] font-bold text-white truncate">{w.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
