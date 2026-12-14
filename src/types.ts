export interface WallpaperItem {
  id: string;
  title: string;
  type: 'movie' | 'tv' | 'art';
  backdropUrl: string;
  posterUrl: string;
  overview: string;
  voteAverage: number;
  releaseDate: string;
  genres: string[];
  backdropType?: string;
}

export interface WallpaperSettings {
  category: 'trending' | 'movies' | 'tv' | 'scifi' | 'animation';
  rotationInterval: number; // in minutes (15, 30, 60, 360, 1440)
  imageQuality: 'original' | 'w1280' | 'w780';
  showTitleBadge: boolean;
  tmdbApiKey: string;
}

export interface WallpaperStats {
  dailyGeneratedCount: number;
  totalRotations: number;
  activeFeedStatus: 'Online' | 'Syncing' | 'Offline';
  lastSyncedAt: string;
}
