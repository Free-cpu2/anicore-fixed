import React, { useState, useEffect } from 'react';
import AnimeCard from '../components/AnimeCard';
import './ListPage.css';

const ListPage = ({ isLoggedIn, user }) => {
  const [activeTab, setActiveTab] = useState('watchlist');
  const [watchlist, setWatchlist] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);

  // Sample data for demonstration
  useEffect(() => {
    // In a real app, this would come from an API or local storage
    setWatchlist([
      {
        id: 1,
        title: 'Fullmetal Alchemist: Brotherhood',
        rating: 9.1,
        genre: 'Action, Adventure',
        image: 'https://resizing.flixster.com/D5mLRg__QUp4UEhtOwifL9pcTYU=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9065121_b_v8_aa.jpg',
        videoUrl: '/videos/fullmetal-alchemist.mp4',
        episodes: 64,
        watchedEpisodes: 15,
        status: 'Watching'
      },
      {
        id: 3,
        title: 'Solo Leveling',
        rating: 8.5,
        genre: 'Action, Fantasy',
        image: 'https://m.media-amazon.com/images/I/81OYRZEQG7L._UF1000,1000_QL80_.jpg',
        videoUrl: '/videos/solo-leveling.mp4',
        episodes: 12,
        watchedEpisodes: 0,
        status: 'Plan to Watch'
      },
      {
        id: 5,
        title: 'Kaiju No. 8',
        rating: 7.8,
        genre: 'Action, Sci-Fi',
        image: 'https://m.media-amazon.com/images/M/MV5BM2VmNTc3OWQtOTVmMy00MGZlLTk3N2QtM2YwZDE5MWVjZmM5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        videoUrl: '/videos/kaiju-no-8.mp4',
        episodes: 12,
        watchedEpisodes: 8,
        status: 'Watching'
      }
    ]);

    setFavorites([
      {
        id: 2,
        title: 'Demon Slayer: Mugen Train',
        rating: 8.7,
        genre: 'Action, Fantasy',
        image: 'https://a.storyblok.com/f/178900/2000x3000/f0e97a5182/demon-slayer-kimetsu-no-yaiba-the-movie_-mugen-train-key-art.png/m/filters:quality(95)format(webp)',
        videoUrl: '/videos/demon-slayer.mp4',
        episodes: 26,
        dateAdded: '2024-12-15'
      },
      {
        id: 12,
        title: 'Kaguya-sama: Love is War',
        rating: 8.7,
        genre: 'Romance, Comedy',
        image: 'https://m.media-amazon.com/images/M/MV5BMTM1ZWViNWMtZWY2ZC00YmYyLTk1ZGEtMzRjOWI2YTM1OTI3XkEyXkFqcGc@._V1_.jpg',
        videoUrl: '/videos/kaguya-sama.mp4',
        episodes: 37,
        dateAdded: '2024-12-10'
      }
    ]);

    setWatchHistory([
      {
        id: 13,
        title: 'Cyberpunk: Edgerunners',
        rating: 8.6,
        genre: 'Sci-Fi, Action',
        image: 'https://cdn.myanimelist.net/images/anime/1818/126435.jpg',
        videoUrl: '/videos/cyberpunk-edgerunners.mp4',
        episodes: 10,
        lastWatched: '2024-12-20',
        watchedEpisodes: 10,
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
        lastWatched: '2024-12-18',
        watchedEpisodes: 1,
        status: 'Completed'
      }
    ]);
  }, []);

  const removeFromList = (animeId, listType) => {
    switch (listType) {
      case 'watchlist':
        setWatchlist(prev => prev.filter(anime => anime.id !== animeId));
        break;
      case 'favorites':
        setFavorites(prev => prev.filter(anime => anime.id !== animeId));
        break;
      case 'history':
        setWatchHistory(prev => prev.filter(anime => anime.id !== animeId));
        break;
    }
  };

  const getProgressPercentage = (watched, total) => {
    return Math.round((watched / total) * 100);
  };

  const renderAnimeWithProgress = (anime, listType) => (
    <div key={anime.id} className="list-anime-item">
      <AnimeCard anime={anime} />
      <div className="anime-list-info">
        {listType === 'watchlist' && (
          <div className="progress-info">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${getProgressPercentage(anime.watchedEpisodes, anime.episodes)}%` }}
              ></div>
            </div>
            <span className="progress-text">
              {anime.watchedEpisodes}/{anime.episodes} episodes
            </span>
            <span className={`status ${anime.status.toLowerCase().replace(' ', '-')}`}>
              {anime.status}
            </span>
          </div>
        )}
        {listType === 'favorites' && (
          <div className="favorite-info">
            <span className="date-added">Added: {anime.dateAdded}</span>
          </div>
        )}
        {listType === 'history' && (
          <div className="history-info">
            <span className="last-watched">Last watched: {anime.lastWatched}</span>
            <span className={`status ${anime.status.toLowerCase()}`}>
              {anime.status}
            </span>
          </div>
        )}
        <button 
          className="remove-btn"
          onClick={() => removeFromList(anime.id, listType)}
        >
          <i className="fas fa-trash"></i>
          Remove
        </button>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <div className="list-page">
        <div className="container">
          <div className="login-required">
            <i className="fas fa-user-lock"></i>
            <h2>Login Required</h2>
            <p>Please log in to view your anime lists</p>
            <button className="btn-login">Log In</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="list-page">
      <div className="container">
        <div className="list-header">
          <h1>My Anime Lists</h1>
          <p>Manage your watchlist, favorites, and viewing history</p>
        </div>

        <div className="list-tabs">
          <button 
            className={`tab ${activeTab === 'watchlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('watchlist')}
          >
            <i className="fas fa-list"></i>
            Watchlist ({watchlist.length})
          </button>
          <button 
            className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            <i className="fas fa-heart"></i>
            Favorites ({favorites.length})
          </button>
          <button 
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <i className="fas fa-history"></i>
            History ({watchHistory.length})
          </button>
        </div>

        <div className="list-content">
          {activeTab === 'watchlist' && (
            <div className="watchlist-section">
              {watchlist.length > 0 ? (
                <div className="anime-list-grid">
                  {watchlist.map(anime => renderAnimeWithProgress(anime, 'watchlist'))}
                </div>
              ) : (
                <div className="empty-list">
                  <i className="fas fa-list"></i>
                  <h3>Your watchlist is empty</h3>
                  <p>Start adding anime to your watchlist to keep track of what you want to watch!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div className="favorites-section">
              {favorites.length > 0 ? (
                <div className="anime-list-grid">
                  {favorites.map(anime => renderAnimeWithProgress(anime, 'favorites'))}
                </div>
              ) : (
                <div className="empty-list">
                  <i className="fas fa-heart"></i>
                  <h3>No favorites yet</h3>
                  <p>Mark anime as favorites to easily find them later!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="history-section">
              {watchHistory.length > 0 ? (
                <div className="anime-list-grid">
                  {watchHistory.map(anime => renderAnimeWithProgress(anime, 'history'))}
                </div>
              ) : (
                <div className="empty-list">
                  <i className="fas fa-history"></i>
                  <h3>No viewing history</h3>
                  <p>Your recently watched anime will appear here!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListPage;