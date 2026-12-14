import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Fallback high-res movie & series backdrops
const DEFAULT_WALLPAPERS = [
  {
    id: 'dune-2',
    title: 'Dune: Part Two',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge.',
    voteAverage: 8.7,
    releaseDate: '2024-02-27',
    genres: ['Sci-Fi', 'Adventure'],
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    overview: 'A team of explorers travel through a wormhole in space.',
    voteAverage: 8.8,
    releaseDate: '2014-11-05',
    genres: ['Sci-Fi', 'Drama'],
  },
  {
    id: 'spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    overview: 'Miles Morales catapults across the Multiverse.',
    voteAverage: 8.7,
    releaseDate: '2023-05-31',
    genres: ['Animation', 'Action'],
  },
  {
    id: 'batman',
    title: 'The Batman',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    overview: 'When a sadistic serial killer begins murdering key political figures.',
    voteAverage: 7.8,
    releaseDate: '2022-03-01',
    genres: ['Crime', 'Mystery'],
  },
  {
    id: 'arcane',
    title: 'Arcane',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop',
    overview: 'Set in the utopian region of Piltover and the oppressed underground of Zaun.',
    voteAverage: 9.0,
    releaseDate: '2021-11-06',
    genres: ['Animation', 'Sci-Fi'],
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    overview: 'When a young boy vanishes, a small town uncovers a mystery.',
    voteAverage: 8.6,
    releaseDate: '2016-07-15',
    genres: ['Sci-Fi', 'Horror'],
  }
];

// API endpoint to fetch wallpapers (with optional TMDB API proxy)
app.get('/api/wallpapers', async (req, res) => {
  const apiKey = (req.query.apiKey as string) || process.env.TMDB_API_KEY;
  const category = (req.query.category as string) || 'trending';

  if (!apiKey) {
    // Return curated fallback backdrops
    return res.json({ success: true, source: 'curated', results: DEFAULT_WALLPAPERS });
  }

  try {
    let url = 'https://api.themoviedb.org/3/trending/all/day?api_key=' + apiKey;
    if (category === 'movies') {
      url = 'https://api.themoviedb.org/3/trending/movie/day?api_key=' + apiKey;
    } else if (category === 'tv') {
      url = 'https://api.themoviedb.org/3/trending/tv/day?api_key=' + apiKey;
    }

    const response = await fetch(url);
    const data = await response.json() as any;

    if (!data.results) {
      return res.json({ success: true, source: 'curated', results: DEFAULT_WALLPAPERS });
    }

    const mapped = data.results
      .filter((item: any) => item.backdrop_path || item.poster_path)
      .map((item: any) => {
        const bgUrl = item.backdrop_path
          ? 'https://image.tmdb.org/t/p/original' + item.backdrop_path
          : (item.poster_path ? 'https://image.tmdb.org/t/p/original' + item.poster_path : 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop');
        const postUrl = item.poster_path
          ? 'https://image.tmdb.org/t/p/w500' + item.poster_path
          : bgUrl;
        return {
          id: item.id.toString(),
          title: item.title || item.name || item.original_title || 'Untitled',
          type: item.media_type === 'tv' ? 'tv' : 'movie',
          backdropUrl: bgUrl,
          posterUrl: postUrl,
          overview: item.overview || '',
          voteAverage: Math.round((item.vote_average || 0) * 10) / 10,
          releaseDate: item.release_date || item.first_air_date || '',
          genres: []
        };
      });

    res.json({ success: true, source: 'tmdb', results: mapped.length > 0 ? mapped : DEFAULT_WALLPAPERS });
  } catch (err) {
    console.error('TMDB fetch error:', err);
    res.json({ success: true, source: 'curated', results: DEFAULT_WALLPAPERS });
  }
});

// Projectivy Launcher compatible JSON wallpaper feed endpoint
app.get('/api/wallpapers/feed.json', async (req, res) => {
  const apiKey = req.query.apiKey as string;
  const category = (req.query.category as string) || 'trending';

  let items = DEFAULT_WALLPAPERS;
  if (apiKey) {
    try {
      let url = 'https://api.themoviedb.org/3/trending/all/day?api_key=' + apiKey;
      const response = await fetch(url);
      const data = await response.json() as any;
      if (data.results) {
        items = data.results
          .filter((item: any) => item.backdrop_path)
          .map((item: any) => ({
            id: item.id.toString(),
            title: item.title || item.name || 'Untitled',
            type: item.media_type || 'movie',
            backdropUrl: 'https://image.tmdb.org/t/p/original' + item.backdrop_path,
            posterUrl: item.poster_path ? 'https://image.tmdb.org/t/p/w500' + item.poster_path : '',
            overview: item.overview || '',
            voteAverage: item.vote_average || 0,
            releaseDate: item.release_date || item.first_air_date || '',
            genres: []
          }));
      }
    } catch (e) {
      console.error('Feed fetch error:', e);
    }
  }

  // Projectivy wallpaper feed schema or standard array of image URLs
  const feed = {
    version: '1.0',
    title: 'CineWall Trending Movies & Series',
    description: 'Dynamic cinematic wallpaper feed for Projectivy Launcher',
    updatedAt: new Date().toISOString(),
    wallpapers: items.map(item => ({
      url: item.backdropUrl,
      thumb: item.posterUrl || item.backdropUrl,
      title: item.title,
      subtitle: `${item.releaseDate ? item.releaseDate.substring(0, 4) : ''} • ★ ${item.voteAverage} • ${item.type.toUpperCase()}`,
      description: item.overview
    }))
  };

  res.setHeader('Content-Type', 'application/json');
  res.json(feed);
});

// Vite middleware for development
if (process.env.NODE_ENV !== 'production') {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true, hmr: false }
  });
  app.use(vite.middlewares);
} else {
  const distPath = path.join(__dirname, 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`CineWall server running on http://0.0.0.0:${PORT}`);
});
