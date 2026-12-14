import React, { useState } from 'react';
import { WallpaperItem } from '../types';
import { Search, Star, Bookmark, ExternalLink, Tv, Sparkles, Film, Play, Check } from 'lucide-react';

interface WallpaperGalleryProps {
  wallpapers: WallpaperItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectForPreview: (wallpaper: WallpaperItem) => void;
  category: string;
  setCategory: (cat: string) => void;
  loading: boolean;
}

export const WallpaperGallery: React.FC<WallpaperGalleryProps> = ({
  wallpapers,
  favorites,
  onToggleFavorite,
  onSelectForPreview,
  category,
  setCategory,
  loading
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredWallpapers = wallpapers.filter(w =>
    w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-slate-900/60 border border-white/10 p-8 md:p-12 mb-8 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Projectivy Launcher Live Wallpaper Feed</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Cinematic Art for Your TV
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            Transform your Android TV home screen with breathtaking 4K backdrops from trending movies and series. Plug our dynamic JSON feed directly into Projectivy Launcher for automated daily updates.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                if (wallpapers.length > 0) onSelectForPreview(wallpapers[0]);
              }}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-5 py-3 rounded-xl shadow-lg shadow-purple-500/25 transition-all"
            >
              <Tv className="w-4 h-4" />
              <span>Preview on TV Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {[
            { id: 'trending', label: '🔥 Trending Now' },
            { id: 'movies', label: '🎬 Movies' },
            { id: 'tv', label: '📺 TV Series' },
            { id: 'scifi', label: '🚀 Sci-Fi & Fantasy' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium whitespace-nowrap transition-all ${
                category === cat.id
                  ? 'bg-white text-black font-bold shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search movies, series..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="aspect-video bg-white/5 rounded-2xl animate-pulse border border-white/10" />
          ))}
        </div>
      ) : filteredWallpapers.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
          <Film className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No wallpapers found</h3>
          <p className="text-gray-400 text-sm">Try searching for something else or switch categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWallpapers.map(item => {
            const isFav = favorites.includes(item.id);
            const isCopied = copiedId === item.id;

            return (
              <div
                key={item.id}
                className="group relative bg-[#121216] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 shadow-xl flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-black/40">
                  <img
                    src={item.backdropUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/40 opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-white border border-white/15">
                      {item.type}
                    </span>
                    {item.voteAverage > 0 && (
                      <span className="flex items-center space-x-1 px-2 py-1 rounded-md bg-amber-500/20 backdrop-blur-md text-amber-300 text-[10px] font-bold border border-amber-500/30">
                        <Star className="w-3 h-3 fill-amber-300" />
                        <span>{item.voteAverage}</span>
                      </span>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md border transition-all ${
                      isFav
                        ? 'bg-purple-600 border-purple-500 text-white shadow-lg'
                        : 'bg-black/40 border-white/15 text-gray-300 hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick Preview Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-xs">
                    <button
                      onClick={() => onSelectForPreview(item)}
                      className="flex items-center space-x-2 bg-white text-black font-semibold px-4 py-2.5 rounded-xl shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all"
                    >
                      <Tv className="w-4 h-4" />
                      <span>Preview Wallpaper</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                      <span>{item.releaseDate ? item.releaseDate.substring(0, 4) : 'Recent'}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 line-clamp-1">{item.title}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">{item.overview}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <button
                      onClick={() => handleCopyUrl(item.backdropUrl, item.id)}
                      className="flex items-center space-x-1.5 text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied URL</span>
                        </>
                      ) : (
                        <>
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Copy Image URL</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onSelectForPreview(item)}
                      className="flex items-center space-x-1 text-xs font-medium bg-white/10 hover:bg-white/15 text-white px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Tv className="w-3.5 h-3.5" />
                      <span>Set TV Preview</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
