import React, { useState } from 'react';
import { WallpaperSettings, WallpaperStats } from '../types';
import { Settings, Sliders, Key, Activity, RefreshCcw, Check, Sparkles, Shield, Clock, Eye } from 'lucide-react';

interface SettingsPanelProps {
  settings: WallpaperSettings;
  onUpdateSettings: (settings: WallpaperSettings) => void;
  stats: WallpaperStats;
  onRefreshFeed: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdateSettings,
  stats,
  onRefreshFeed
}) => {
  const [apiKey, setApiKey] = useState(settings.tmdbApiKey);
  const [category, setCategory] = useState(settings.category);
  const [rotationInterval, setRotationInterval] = useState(settings.rotationInterval);
  const [imageQuality, setImageQuality] = useState(settings.imageQuality);
  const [showTitleBadge, setShowTitleBadge] = useState(settings.showTitleBadge);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      ...settings,
      tmdbApiKey: apiKey,
      category,
      rotationInterval,
      imageQuality,
      showTitleBadge
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* Analytics & Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Daily Generated Count</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{stats.dailyGeneratedCount}</div>
          <p className="text-[11px] text-gray-500 mt-1">Wallpapers rotated today</p>
        </div>

        <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Rotations</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{stats.totalRotations}</div>
          <p className="text-[11px] text-gray-500 mt-1">Lifetime feed syncs</p>
        </div>

        <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Feed Status</span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">{stats.activeFeedStatus}</div>
          <p className="text-[11px] text-gray-500 mt-1">Projectivy JSON feed active</p>
        </div>

        <div className="bg-[#121216] border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">Quick Refresh</span>
            <p className="text-xs text-gray-300 mb-4">Force sync trending movies & series.</p>
          </div>
          <button
            onClick={onRefreshFeed}
            className="w-full flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/15 text-white font-semibold py-2.5 rounded-xl transition-all text-xs"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Refresh Feed Now</span>
          </button>
        </div>
      </div>

      {/* Settings Form */}
      <div className="bg-[#121216] border border-white/10 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Sliders className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Plugin Control Center</h2>
            <p className="text-xs text-gray-400">Configure wallpaper generation parameters, quality, and rotation speed.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Default Category */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Default Wallpaper Category
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-all"
              >
                <option value="trending" className="bg-[#121216]">🔥 Trending All (Movies & Series)</option>
                <option value="movies" className="bg-[#121216]">🎬 Trending Movies Only</option>
                <option value="tv" className="bg-[#121216]">📺 Trending TV Series Only</option>
                <option value="scifi" className="bg-[#121216]">🚀 Sci-Fi & Fantasy</option>
                <option value="animation" className="bg-[#121216]">✨ Animation & Anime</option>
              </select>
            </div>

            {/* Rotation Interval */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Wallpaper Rotation Frequency
              </label>
              <select
                value={rotationInterval}
                onChange={e => setRotationInterval(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-all"
              >
                <option value={15} className="bg-[#121216]">Every 15 Minutes</option>
                <option value={30} className="bg-[#121216]">Every 30 Minutes</option>
                <option value={60} className="bg-[#121216]">Every 1 Hour (Recommended)</option>
                <option value={360} className="bg-[#121216]">Every 6 Hours</option>
                <option value={1440} className="bg-[#121216]">Once Daily (24 Hours)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image Quality */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Backdrop Image Quality
              </label>
              <select
                value={imageQuality}
                onChange={e => setImageQuality(e.target.value as any)}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-all"
              >
                <option value="original" className="bg-[#121216]">4K UHD Original (Best Quality)</option>
                <option value="w1280" className="bg-[#121216]">HD 1280px (Fast Loading)</option>
                <option value="w780" className="bg-[#121216]">Standard 780px (Data Saver)</option>
              </select>
            </div>

            {/* Title Badge Toggle */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Movie Title Badge Display
              </label>
              <div className="flex items-center space-x-4 bg-white/5 border border-white/15 rounded-xl px-4 py-3">
                <input
                  type="checkbox"
                  id="showTitle"
                  checked={showTitleBadge}
                  onChange={e => setShowTitleBadge(e.target.checked)}
                  className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                />
                <label htmlFor="showTitle" className="text-sm text-gray-200 cursor-pointer select-none flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span>Show compact top-left movie title</span>
                </label>
              </div>
            </div>
          </div>

          {/* TMDB API Key */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              TMDB API Key (Live Daily Trending Source)
            </label>
            <input
              type="text"
              placeholder="e.g. 7f8e9d..."
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-all font-mono"
            />
            <p className="text-[11px] text-gray-400 mt-2">
              Leave blank to use curated cinematic masterpieces. Get a free API key at <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer" className="text-purple-400 underline">themoviedb.org</a>.
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end pt-4 border-t border-white/10">
            <button
              type="submit"
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-purple-500/25 transition-all text-sm"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Settings Saved Successfully!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Save Settings & Update Feed</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
