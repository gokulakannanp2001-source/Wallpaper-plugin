import React, { useState, useEffect } from 'react';
import { WallpaperItem, WallpaperSettings, WallpaperStats } from './types';
import { FALLBACK_WALLPAPERS } from './data/fallbackWallpapers';
import { Header } from './components/Header';
import { WallpaperGallery } from './components/WallpaperGallery';
import { TVPreview } from './components/TVPreview';
import { ProjectivyGuideModal } from './components/ProjectivyGuideModal';
import { SettingsPanel } from './components/SettingsPanel';
import { TVAppMode } from './components/TVAppMode';
import { Bookmark, Film, Tv, Sparkles, Settings } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<'gallery' | 'preview' | 'setup' | 'favorites' | 'settings' | 'tv-app'>('tv-app');
  const [wallpapers, setWallpapers] = useState<WallpaperItem[]>(FALLBACK_WALLPAPERS);
  const [currentWallpaper, setCurrentWallpaper] = useState<WallpaperItem | null>(FALLBACK_WALLPAPERS[0]);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('cinewall_favorites');
    return saved ? JSON.parse(saved) : ['dune-2', 'interstellar'];
  });
  const [category, setCategory] = useState<string>('trending');
  const [loading, setLoading] = useState<boolean>(false);
  const [settings, setSettings] = useState<WallpaperSettings>(() => {
    const saved = localStorage.getItem('cinewall_settings');
    return saved ? JSON.parse(saved) : {
      category: 'trending',
      rotationInterval: 60,
      imageQuality: 'original',
      showTitleBadge: true,
      tmdbApiKey: ''
    };
  });
  const [stats, setStats] = useState<WallpaperStats>({
    dailyGeneratedCount: 42,
    totalRotations: 318,
    activeFeedStatus: 'Online',
    lastSyncedAt: new Date().toLocaleTimeString()
  });

  useEffect(() => {
    localStorage.setItem('cinewall_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cinewall_settings', JSON.stringify(settings));
    setCategory(settings.category);
  }, [settings]);

  // Fetch wallpapers when category or API key changes
  useEffect(() => {
    const fetchWallpapers = async () => {
      setLoading(true);
      try {
        if (settings.tmdbApiKey) {
          let tmdbUrl = `https://api.themoviedb.org/3/trending/all/day?api_key=${settings.tmdbApiKey}`;
          if (category === 'movies') {
            tmdbUrl = `https://api.themoviedb.org/3/trending/movie/day?api_key=${settings.tmdbApiKey}`;
          } else if (category === 'tv') {
            tmdbUrl = `https://api.themoviedb.org/3/trending/tv/day?api_key=${settings.tmdbApiKey}`;
          }
          const response = await fetch(tmdbUrl);
          const data = await response.json();
          if (data.results) {
            const mapped = data.results
              .filter((item: any) => item.backdrop_path || item.poster_path)
              .map((item: any) => ({
                id: item.id.toString(),
                title: item.title || item.name || item.original_title || 'Untitled',
                type: item.media_type === 'tv' ? 'tv' : 'movie',
                backdropUrl: item.backdrop_path ? 'https://image.tmdb.org/t/p/original' + item.backdrop_path : 'https://image.tmdb.org/t/p/original' + item.poster_path,
                posterUrl: item.poster_path ? 'https://image.tmdb.org/t/p/w500' + item.poster_path : '',
                overview: item.overview || '',
                voteAverage: Math.round((item.vote_average || 0) * 10) / 10,
                releaseDate: item.release_date || item.first_air_date || '',
                genres: []
              }));
            if (mapped.length > 0) {
              setWallpapers(mapped);
              if (!currentWallpaper) setCurrentWallpaper(mapped[0]);
              setStats(prev => ({
                ...prev,
                dailyGeneratedCount: prev.dailyGeneratedCount + 1,
                totalRotations: prev.totalRotations + 1,
                lastSyncedAt: new Date().toLocaleTimeString()
              }));
              setLoading(false);
              return;
            }
          }
        }

        // Fallback / local filtering
        let filtered = FALLBACK_WALLPAPERS;
        if (category === 'movies') {
          filtered = FALLBACK_WALLPAPERS.filter(w => w.type === 'movie');
        } else if (category === 'tv') {
          filtered = FALLBACK_WALLPAPERS.filter(w => w.type === 'tv');
        } else if (category === 'scifi') {
          filtered = FALLBACK_WALLPAPERS.filter(w => w.genres.includes('Sci-Fi'));
        }
        setWallpapers(filtered);
        if (!currentWallpaper && filtered[0]) {
          setCurrentWallpaper(filtered[0]);
        }
      } catch (err) {
        console.error('Failed to fetch wallpapers:', err);
        setWallpapers(FALLBACK_WALLPAPERS);
      } finally {
        setLoading(false);
      }
    };

    fetchWallpapers();
  }, [category, settings.tmdbApiKey]);

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectForPreview = (wallpaper: WallpaperItem) => {
    setCurrentWallpaper(wallpaper);
    setActiveTab('preview');
  };

  const favoriteWallpapers = wallpapers.filter(w => favorites.includes(w.id));

  return (
    <div className="min-h-screen bg-[#070709] text-[#f4f3ef] flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      {activeTab !== 'tv-app' && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          favoritesCount={favorites.length}
        />
      )}

      <main className="flex-1 flex flex-col">
        {activeTab === 'tv-app' && (
          <TVAppMode wallpapers={wallpapers} settings={settings} />
        )}

        {activeTab === 'gallery' && (
          <WallpaperGallery
            wallpapers={wallpapers}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onSelectForPreview={handleSelectForPreview}
            category={category}
            setCategory={setCategory}
            loading={loading}
          />
        )}

        {activeTab === 'preview' && (
          <TVPreview
            wallpapers={wallpapers}
            currentWallpaper={currentWallpaper}
            onSelectWallpaper={setCurrentWallpaper}
            settings={settings}
            onUpdateSettings={setSettings}
          />
        )}

        {activeTab === 'setup' && (
          <ProjectivyGuideModal />
        )}

        {activeTab === 'settings' && (
          <SettingsPanel
            settings={settings}
            onUpdateSettings={setSettings}
            stats={stats}
            onRefreshFeed={() => {
              setStats(prev => ({
                ...prev,
                dailyGeneratedCount: prev.dailyGeneratedCount + 5,
                totalRotations: prev.totalRotations + 1,
                lastSyncedAt: new Date().toLocaleTimeString()
              }));
            }}
          />
        )}

        {activeTab === 'favorites' && (
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                <Bookmark className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Saved Cinematic Wallpapers</h2>
                <p className="text-xs text-gray-400">Your favorite movie and TV backdrops pinned for your TV rotation.</p>
              </div>
            </div>

            {favoriteWallpapers.length === 0 ? (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
                <Bookmark className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No saved wallpapers yet</h3>
                <p className="text-gray-400 text-sm mb-6">Click the bookmark icon on any wallpaper in the gallery to save it here.</p>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-5 py-2.5 rounded-xl transition-all"
                >
                  Browse Gallery
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteWallpapers.map(item => (
                  <div
                    key={item.id}
                    className="group relative bg-[#121216] rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all shadow-xl flex flex-col"
                  >
                    <div className="relative aspect-video overflow-hidden bg-black/40">
                      <img src={item.backdropUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <button
                        onClick={() => handleToggleFavorite(item.id)}
                        className="absolute top-3 right-3 p-2 rounded-xl bg-purple-600 border border-purple-500 text-white shadow-lg"
                      >
                        <Bookmark className="w-4 h-4 fill-white" />
                      </button>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-xs text-gray-400 line-clamp-2">{item.overview}</p>
                      </div>
                      <div className="pt-4 mt-4 border-t border-white/10 flex justify-end">
                        <button
                          onClick={() => handleSelectForPreview(item)}
                          className="flex items-center space-x-1.5 bg-white/10 hover:bg-white/15 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <Tv className="w-3.5 h-3.5" />
                          <span>Preview on TV</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
