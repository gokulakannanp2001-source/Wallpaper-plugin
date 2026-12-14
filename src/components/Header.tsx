import React from 'react';
import { Film, Tv, Layout, Settings, Bookmark, Sparkles, MonitorPlay } from 'lucide-react';

interface HeaderProps {
  activeTab: 'gallery' | 'preview' | 'setup' | 'favorites' | 'settings' | 'tv-app';
  setActiveTab: (tab: 'gallery' | 'preview' | 'setup' | 'favorites' | 'settings' | 'tv-app') => void;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Film className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            CineWall
          </h1>
          <p className="text-xs text-gray-400">Android TV Wallpaper App</p>
        </div>
      </div>

      <nav className="hidden lg:flex items-center space-x-1 bg-white/5 p-1 rounded-xl border border-white/10">
        <button
          onClick={() => setActiveTab('tv-app')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'tv-app'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-purple-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <MonitorPlay className="w-4 h-4 animate-pulse" />
          <span>Launch TV App</span>
        </button>

        <button
          onClick={() => setActiveTab('gallery')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'gallery'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Gallery</span>
        </button>

        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'preview'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Tv className="w-4 h-4" />
          <span>Simulator</span>
        </button>

        <button
          onClick={() => setActiveTab('setup')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'setup'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Projectivy Feed</span>
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all relative ${
            activeTab === 'favorites'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved</span>
          {favoritesCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-500 text-black font-bold text-xs rounded-full flex items-center justify-center">
              {favoritesCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'settings'
              ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Control Center</span>
        </button>
      </nav>

      <div className="flex items-center space-x-3">
        <button
          onClick={() => setActiveTab('tv-app')}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all"
        >
          <MonitorPlay className="w-4 h-4" />
          <span>Launch TV App</span>
        </button>
      </div>
    </header>
  );
};
