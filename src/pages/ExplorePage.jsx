import React, { useState, useMemo } from 'react';
import AnimeCard from '../components/AnimeCard';
import './ExplorePage.css';

const ExplorePage = () => {
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [sortOrder, setSortOrder] = useState('desc');
  const [searchQuery, setSearchQuery] = useState('');

  const allAnime = [
    {
      id: 1,
      title: 'Fullmetal Alchemist: Brotherhood',
      rating: 9.1,
      genre: 'Action, Adventure',
      image: 'https://resizing.flixster.com/D5mLRg__QUp4UEhtOwifL9pcTYU=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9065121_b_v8_aa.jpg',
      videoUrl: '/videos/fullmetal-alchemist.mp4',
      episodes: 64,
      year: 2009,
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Demon Slayer: Mugen Train',
      rating: 8.7,
      genre: 'Action, Fantasy',
      image: 'https://a.storyblok.com/f/178900/2000x3000/f0e97a5182/demon-slayer-kimetsu-no-yaiba-the-movie_-mugen-train-key-art.png/m/filters:quality(95)format(webp)',
      videoUrl: '/videos/demon-slayer.mp4',
      episodes: 26,
      year: 2021,
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Solo Leveling',
      rating: 8.5,
      genre: 'Action, Fantasy',
      image: 'https://m.media-amazon.com/images/I/81OYRZEQG7L._UF1000,1000_QL80_.jpg',
      videoUrl: '/videos/solo-leveling.mp4',
      episodes: 12,
      year: 2024,
      status: 'Ongoing'
    },
    {
      id: 4,
      title: 'Sakamoto Days',
      rating: 8.3,
      genre: 'Comedy, Action',
      image: 'https://m.media-amazon.com/images/M/MV5BM2MwZDRmYWItNGIzZC00ZWExLWEwNWYtNmM1ZmU3OTA3NmY4XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/sakamoto-days.mp4',
      episodes: 24,
      year: 2025,
      status: 'Upcoming'
    },
    {
      id: 5,
      title: 'Kaiju No. 8',
      rating: 7.8,
      genre: 'Action, Sci-Fi',
      image: 'https://m.media-amazon.com/images/M/MV5BM2VmNTc3OWQtOTVmMy00MGZlLTk3N2QtM2YwZDE5MWVjZmM5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      videoUrl: '/videos/kaiju-no-8.mp4',
      episodes: 12,
      year: 2024,
      status: 'Completed'
    },
    {
      id: 6,
      title: 'Blue Exorcist: Beyond the Snow',
      rating: 7.6,
      genre: 'Action, Fantasy',
      image: 'https://m.media-amazon.com/images/M/MV5BMzEwYjI0NGItNzBjMi00OTJiLTljYzYtM2FjZDcyYWFlNzU1XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/blue-exorcist.mp4',
      episodes: 12,
      year: 2024,
      status: 'Completed'
    },
    {
      id: 7,
      title: 'Delicious in Dungeon',
      rating: 8.2,
      genre: 'Adventure, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BNmU3ZGFhMmYtNzczYy00NTE0LThkYjgtNWFiYTY2NzRkM2QzXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/delicious-in-dungeon.mp4',
      episodes: 24,
      year: 2024,
      status: 'Ongoing'
    },
    {
      id: 8,
      title: 'My Hero Academia - Season 7',
      rating: 7.9,
      genre: 'Action, Superhero',
      image: 'https://m.media-amazon.com/images/I/81in556sKxL.jpg',
      videoUrl: '/videos/my-hero-academia-s7.mp4',
      episodes: 21,
      year: 2024,
      status: 'Completed'
    },
    {
      id: 9,
      title: 'Weathering With You',
      rating: 8.3,
      genre: 'Romance, Fantasy',
      image: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/66/Weathering_with_You_Poster.jpg/250px-Weathering_with_You_Poster.jpg',
      videoUrl: '/videos/weathering-with-you.mp4',
      episodes: 1,
      year: 2019,
      status: 'Completed'
    },
    {
      id: 10,
      title: 'Horimiya',
      rating: 8.1,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BOGUzYmZkZjItNjI5Yi00NjllLThiMjUtYTY0MDI4M2Y0MmZlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/horimiya.mp4',
      episodes: 13,
      year: 2021,
      status: 'Completed'
    },
    {
      id: 11,
      title: 'My Dress-Up Darling',
      rating: 8.2,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BYmJhYjgzYTQtMzMxYi00NTkyLWI2MWItNTgxNjk1NzU0YmQzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      videoUrl: '/videos/my-dress-up-darling.mp4',
      episodes: 12,
      year: 2022,
      status: 'Completed'
    },
    {
      id: 12,
      title: 'Kaguya-sama: Love is War',
      rating: 8.7,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BMTM1ZWViNWMtZWY2ZC00YmYyLTk1ZGEtMzRjOWI2YTM1OTI3XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/kaguya-sama.mp4',
      episodes: 37,
      year: 2019,
      status: 'Completed'
    },
    {
      id: 13,
      title: 'Cyberpunk: Edgerunners',
      rating: 8.6,
      genre: 'Sci-Fi, Action',
      image: 'https://cdn.myanimelist.net/images/anime/1818/126435.jpg',
      videoUrl: '/videos/cyberpunk-edgerunners.mp4',
      episodes: 10,
      year: 2022,
      status: 'Completed'
    },
    {
      id: 14,
      title: 'Ghost in the Shell',
      rating: 8.9,
      genre: 'Sci-Fi, Psychological',
      image: 'https://m.media-amazon.com/images/M/MV5BYzllNGRjYTctY2Q2MS00M2Y3LWE5ZTktODc5ZmMwODE5OTVlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/ghost-in-the-shell.mp4',
      episodes: 26,
      year: 1995,
      status: 'Completed'
    },
    {
      id: 15,
      title: 'Akira',
      rating: 8.7,
      genre: 'Sci-Fi, Action',
      image: 'https://cdn.myanimelist.net/images/anime/1408/114012.jpg',
      videoUrl: '/videos/akira.mp4',
      episodes: 1,
      year: 1988,
      status: 'Completed'
    },
    {
      id: 16,
      title: 'Psycho-Pass',
      rating: 8.4,
      genre: 'Sci-Fi, Thriller',
      image: 'https://cdn.myanimelist.net/images/anime/5/43399.jpg',
      videoUrl: '/videos/psycho-pass.mp4',
      episodes: 22,
      year: 2012,
      status: 'Completed'
    },
    {
      id: 17,
      title: 'Akudama Drive',
      rating: 8.4,
      genre: 'Sci-Fi, Thriller',
      image: 'https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/8751d06c-3d35-4297-8f90-e09f017c0670/600x900',
      videoUrl: '/videos/akudama-drive.mp4',
      episodes: 12,
      year: 2020,
      status: 'Completed'
    },
    {
      id: 18,
      title: 'Dimension W',
      rating: 7.18,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BNzgwYWQ5NzgtOWRiNC00YjZkLTk1MWEtMjYwYjJhOTkwMTE0XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/dimension-w.mp4',
      episodes: 12,
      year: 2016,
      status: 'Completed'
    },
    {
      id: 19,
      title: 'Mardock Scramble',
      rating: 7.42,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BMTg0MzA4MjIzOV5BMl5BanBnXkFtZTgwOTAwMjEwMjE@._V1_.jpg',
      videoUrl: '/videos/mardock-scramble.mp4',
      episodes: 3,
      year: 2010,
      status: 'Completed'
    },
    {
      id: 20,
      title: 'Cowboy Bebop',
      rating: 8.75,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BM2VhZjk2MWMtZjc2OC00YzA4LWI0NzAtZGQ1YjVkOTk5YzVlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/cowboy-bebop.mp4',
      episodes: 26,
      year: 1998,
      status: 'Completed'
    }
  ];

  // Extract unique genres
  const genres = useMemo(() => {
    const genreSet = new Set();
    allAnime.forEach(anime => {
      anime.genre.split(', ').forEach(g => genreSet.add(g));
    });
    return ['All', ...Array.from(genreSet).sort()];
  }, []);

  // Filter and sort anime
  const filteredAndSortedAnime = useMemo(() => {
    let filtered = allAnime;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(anime =>
        anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        anime.genre.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by genre
    if (selectedGenre !== 'All') {
      filtered = filtered.filter(anime =>
        anime.genre.includes(selectedGenre)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'year':
          aValue = a.year;
          bValue = b.year;
          break;
        case 'episodes':
          aValue = a.episodes;
          bValue = b.episodes;
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [searchQuery, selectedGenre, sortBy, sortOrder]);

  return (
    <div className="explore-page">
      <div className="container">
        <div className="explore-header">
          <h1>Explore Anime</h1>
          <p>Discover your next favorite anime from our extensive collection</p>
        </div>

        <div className="filters-section">
          <div className="search-filter">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search anime titles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label>Genre:</label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">Rating</option>
                <option value="title">Title</option>
                <option value="year">Year</option>
                <option value="episodes">Episodes</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Order:</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>
        </div>

        <div className="results-info">
          <p>Showing {filteredAndSortedAnime.length} anime{selectedGenre !== 'All' ? ` in ${selectedGenre}` : ''}</p>
        </div>

        <div className="anime-grid">
          {filteredAndSortedAnime.length > 0 ? (
            filteredAndSortedAnime.map(anime => (
              <AnimeCard key={anime.id} anime={anime} />
            ))
          ) : (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <h3>No anime found</h3>
              <p>Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
