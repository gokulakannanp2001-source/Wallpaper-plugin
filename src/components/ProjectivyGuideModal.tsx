import React, { useState } from 'react';
import { Layout, Copy, Check, Tv, ExternalLink, Sparkles, Smartphone } from 'lucide-react';

export const ProjectivyGuideModal: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const feedUrl = `${window.location.origin}/api/wallpapers/feed.json`;

  const copyUrl = () => {
    navigator.clipboard.writeText(feedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-gradient-to-r from-purple-900/40 via-indigo-900/40 to-slate-900/60 rounded-3xl border border-white/10 p-8 md:p-10 mb-8 shadow-2xl">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
            <Layout className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">Projectivy Launcher & Muzei Setup Guide</h2>
            <p className="text-gray-400 text-sm">How to connect your CineWall feed to Android TV using Muzei Live Wallpaper.</p>
          </div>
        </div>

        {/* Feed URL Box */}
        <div className="bg-black/60 rounded-2xl p-4 border border-white/15 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider block mb-1">Your Live JSON Wallpaper Feed URL</span>
            <code className="text-xs md:text-sm text-gray-200 font-mono break-all">{feedUrl}</code>
          </div>
          <button
            api-key="copy"
            onClick={copyUrl}
            className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Feed URL</span>
              </>
            )}
          </button>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="space-y-6">
          <div className="flex items-start space-x-4 bg-white/5 p-5 rounded-2xl border border-white/10">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Install Muzei Live Wallpaper on your Android TV</h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                Projectivy Launcher integrates seamlessly with live wallpapers. Install the free <strong className="text-white">Muzei Live Wallpaper</strong> app (and a lightweight Muzei URL/Web source extension) from the Google Play Store on your Android TV.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-white/5 p-5 rounded-2xl border border-white/10">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Set Muzei as Wallpaper in Projectivy</h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                Open Projectivy Launcher Settings → <strong className="text-white">UI & Appearance</strong> → <strong className="text-white">Wallpaper</strong> → Select <strong className="text-white">Live Wallpaper</strong> and choose <strong className="text-white">Muzei</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 bg-white/5 p-5 rounded-2xl border border-white/10">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <h3 className="text-base font-bold text-white mb-1">Paste Your CineWall Feed URL into Muzei</h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                Open the Muzei app on your TV, go to source settings, and paste your CineWall Feed URL (`{feedUrl}`). Muzei will automatically fetch trending movie backdrops and rotate them across Projectivy Launcher with the movie title in the top-left corner!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
