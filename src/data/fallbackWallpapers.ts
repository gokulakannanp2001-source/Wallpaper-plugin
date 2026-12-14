import { WallpaperItem } from '../types';

export const FALLBACK_WALLPAPERS: WallpaperItem[] = [
  {
    id: 'dune-2',
    title: 'Dune: Part Two',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    overview: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    voteAverage: 8.7,
    releaseDate: '2024-02-27',
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    backdropType: 'cinematic'
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.',
    voteAverage: 8.8,
    releaseDate: '2014-11-05',
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    backdropType: 'cinematic'
  },
  {
    id: 'spider-verse',
    title: 'Spider-Man: Across the Spider-Verse',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop',
    overview: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    voteAverage: 8.7,
    releaseDate: '2023-05-31',
    genres: ['Animation', 'Action', 'Adventure', 'Sci-Fi'],
    backdropType: 'cinematic'
  },
  {
    id: 'batman',
    title: 'The Batman',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    overview: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city hidden corruption.',
    voteAverage: 7.8,
    releaseDate: '2022-03-01',
    genres: ['Crime', 'Mystery', 'Thriller'],
    backdropType: 'cinematic'
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    overview: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    voteAverage: 8.1,
    releaseDate: '2023-07-19',
    genres: ['Drama', 'History'],
    backdropType: 'cinematic'
  },
  {
    id: 'blade-runner',
    title: 'Blade Runner 2049',
    type: 'movie',
    backdropUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    overview: 'Young Blade Runner K discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.',
    voteAverage: 8.0,
    releaseDate: '2017-10-04',
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    backdropType: 'cinematic'
  },
  {
    id: 'arcane',
    title: 'Arcane',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop',
    overview: 'Set in the utopian region of Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League champions.',
    voteAverage: 9.0,
    releaseDate: '2021-11-06',
    genres: ['Animation', 'Sci-Fi', 'Action', 'Fantasy'],
    backdropType: 'cinematic'
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    overview: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    voteAverage: 8.6,
    releaseDate: '2016-07-15',
    genres: ['Sci-Fi', 'Horror', 'Drama', 'Fantasy'],
    backdropType: 'cinematic'
  },
  {
    id: 'last-of-us',
    title: 'The Last of Us',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    overview: 'After a global pandemic destroys civilization, a hardened survivor takes charge of a 14-year-old girl who may be humanity last hope.',
    voteAverage: 8.8,
    releaseDate: '2023-01-15',
    genres: ['Drama', 'Adventure', 'Horror', 'Sci-Fi'],
    backdropType: 'cinematic'
  },
  {
    id: 'severance',
    title: 'Severance',
    type: 'tv',
    backdropUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop',
    posterUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    overview: 'Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.',
    voteAverage: 8.7,
    releaseDate: '2022-02-18',
    genres: ['Sci-Fi', 'Thriller', 'Mystery'],
    backdropType: 'cinematic'
  }
];
