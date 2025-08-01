import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ListPage from './pages/ListPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import WatchPage from './components/WatchPage';
import ProfilePage from './components/ProfilePage';
import LoginModal from './components/modals/LoginModal';
import SignupModal from './components/modals/SignupModal';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize app state from localStorage
  useEffect(() => {
    const initializeApp = () => {
      try {
        // Restore user authentication state
        const savedUser = localStorage.getItem('anicore_user');
        const savedLoginState = localStorage.getItem('anicore_isLoggedIn');
        const savedTheme = localStorage.getItem('anicore_theme');

        if (savedUser && savedLoginState === 'true') {
          const userData = JSON.parse(savedUser);
          setUser(userData);
          setIsLoggedIn(true);
        }

        if (savedTheme) {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error('Error loading saved data:', error);
        // Clear corrupted data
        localStorage.removeItem('anicore_user');
        localStorage.removeItem('anicore_isLoggedIn');
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Save authentication state to localStorage
  useEffect(() => {
    if (!isLoading) {
      try {
        if (isLoggedIn && user) {
          localStorage.setItem('anicore_user', JSON.stringify(user));
          localStorage.setItem('anicore_isLoggedIn', 'true');
        } else {
          localStorage.removeItem('anicore_user');
          localStorage.removeItem('anicore_isLoggedIn');
        }
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    }
  }, [isLoggedIn, user, isLoading]);

  // Save theme to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('anicore_theme', theme);
    }
  }, [theme, isLoading]);

  // All anime data for search functionality
  const allAnime = useMemo(() => [
    {
      id: 1,
      title: 'Fullmetal Alchemist: Brotherhood',
      rating: 9.1,
      genre: 'Action, Adventure',
      image: 'https://resizing.flixster.com/D5mLRg__QUp4UEhtOwifL9pcTYU=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9065121_b_v8_aa.jpg',
      videoUrl: '/videos/fullmetal-alchemist.mp4',
      episodes: 64
    },
    {
      id: 2,
      title: 'Demon Slayer: Mugen Train',
      rating: 8.7,
      genre: 'Action, Fantasy',
      image: 'https://a.storyblok.com/f/178900/2000x3000/f0e97a5182/demon-slayer-kimetsu-no-yaiba-the-movie_-mugen-train-key-art.png/m/filters:quality(95)format(webp)',
      videoUrl: '/videos/demon-slayer.mp4',
      episodes: 26
    },
    {
      id: 3,
      title: 'Solo Leveling',
      rating: 8.5,
      genre: 'Action, Fantasy',
      image: 'https://m.media-amazon.com/images/I/81OYRZEQG7L._UF1000,1000_QL80_.jpg',
      videoUrl: '/videos/solo-leveling.mp4',
      episodes: 12
    },
    {
      id: 4,
      title: 'Sakamoto Days',
      rating: 8.3,
      genre: 'Comedy, Action',
      image: 'https://m.media-amazon.com/images/M/MV5BM2MwZDRmYWItNGIzZC00ZWExLWEwNWYtNmM1ZmU3OTA3NmY4XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/sakamoto-days.mp4',
      episodes: 24
    },
    {
      id: 5,
      title: 'Kaiju No. 8',
      rating: 7.8,
      genre: 'Action, Sci-Fi',
      image: 'https://m.media-amazon.com/images/M/MV5BM2VmNTc3OWQtOTVmMy00MGZlLTk3N2QtM2YwZDE5MWVjZmM5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      videoUrl: '/videos/kaiju-no-8.mp4',
      episodes: 12
    },
    {
      id: 6,
      title: 'Blue Exorcist: Beyond the Snow',
      rating: 7.6,
      genre: 'Action, Fantasy',
      image: 'https://m.media-amazon.com/images/M/MV5BMzEwYjI0NGItNzBjMi00OTJiLTljYzYtM2FjZDcyYWFlNzU1XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/blue-exorcist.mp4',
      episodes: 12
    },
    {
      id: 7,
      title: 'Delicious in Dungeon',
      rating: 8.2,
      genre: 'Adventure, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BNmU3ZGFhMmYtNzczYy00NTE0LThkYjgtNWFiYTY2NzRkM2QzXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/delicious-in-dungeon.mp4',
      episodes: 24
    },
    {
      id: 8,
      title: 'My Hero Academia - Season 7',
      rating: 7.9,
      genre: 'Action, Superhero',
      image: 'https://m.media-amazon.com/images/I/81in556sKxL.jpg',
      videoUrl: '/videos/my-hero-academia-s7.mp4',
      episodes: 21
    },
    {
      id: 9,
      title: 'Weathering With You',
      rating: 8.3,
      genre: 'Romance, Fantasy',
      image: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/66/Weathering_with_You_Poster.jpg/250px-Weathering_with_You_Poster.jpg',
      videoUrl: '/videos/weathering-with-you.mp4',
      episodes: 1
    },
    {
      id: 10,
      title: 'Horimiya',
      rating: 8.1,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BOGUzYmZkZjItNjI5Yi00NjllLThiMjUtYTY0MDI4M2Y0MmZlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/horimiya.mp4',
      episodes: 13
    },
    {
      id: 11,
      title: 'My Dress-Up Darling',
      rating: 8.2,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BYmJhYjgzYTQtMzMxYi00NTkyLWI2MWItNTgxNjk1NzU0YmQzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
      videoUrl: '/videos/my-dress-up-darling.mp4',
      episodes: 12
    },
    {
      id: 12,
      title: 'Kaguya-sama: Love is War',
      rating: 8.7,
      genre: 'Romance, Comedy',
      image: 'https://m.media-amazon.com/images/M/MV5BMTM1ZWViNWMtZWY2ZC00YmYyLTk1ZGEtMzRjOWI2YTM1OTI3XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/kaguya-sama.mp4',
      episodes: 37
    },
    {
      id: 13,
      title: 'Cyberpunk: Edgerunners',
      rating: 8.6,
      genre: 'Sci-Fi, Action',
      image: 'https://cdn.myanimelist.net/images/anime/1818/126435.jpg',
      videoUrl: '/videos/cyberpunk-edgerunners.mp4',
      episodes: 10
    },
    {
      id: 14,
      title: 'Ghost in the Shell',
      rating: 8.9,
      genre: 'Sci-Fi, Psychological',
      image: 'https://m.media-amazon.com/images/M/MV5BYzllNGRjYTctY2Q2MS00M2Y3LWE5ZTktODc5ZmMwODE5OTVlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/ghost-in-the-shell.mp4',
      episodes: 26
    },
    {
      id: 15,
      title: 'Akira',
      rating: 8.7,
      genre: 'Sci-Fi, Action',
      image: 'https://cdn.myanimelist.net/images/anime/1408/114012.jpg',
      videoUrl: '/videos/akira.mp4',
      episodes: 1
    },
    {
      id: 16,
      title: 'Psycho-Pass',
      rating: 8.4,
      genre: 'Sci-Fi, Thriller',
      image: 'https://cdn.myanimelist.net/images/anime/5/43399.jpg',
      videoUrl: '/videos/psycho-pass.mp4',
      episodes: 22
    },
    {
      id: 17,
      title: 'Akudama Drive',
      rating: 8.4,
      genre: 'Sci-Fi, Thriller',
      image: 'https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/8751d06c-3d35-4297-8f90-e09f017c0670/600x900',
      videoUrl: '/videos/akudama-drive.mp4',
      episodes: 12
    },
    {
      id: 18,
      title: 'Dimension W',
      rating: 7.18,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BNzgwYWQ5NzgtOWRiNC00YjZkLTk1MWEtMjYwYjJhOTkwMTE0XkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/dimension-w.mp4',
      episodes: 12
    },
    {
      id: 19,
      title: 'Mardock Scramble',
      rating: 7.42,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BMTg0MzA4MjIzOV5BMl5BanBnXkFtZTgwOTAwMjEwMjE@._V1_.jpg',
      videoUrl: '/videos/mardock-scramble.mp4',
      episodes: 3
    },
    {
      id: 20,
      title: 'Cowboy Bebop',
      rating: 8.75,
      genre: 'Sci-Fi, Thriller',
      image: 'https://m.media-amazon.com/images/M/MV5BM2VhZjk2MWMtZjc2OC00YzA4LWI0NzAtZGQ1YjVkOTk5YzVlXkEyXkFqcGc@._V1_.jpg',
      videoUrl: '/videos/cowboy-bebop.mp4',
      episodes: 26
    }
  ], []);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }
    const results = allAnime.filter(anime =>
      anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      anime.genre.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results);
    setShowSearchResults(true);
  }, [searchQuery, allAnime]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'dark' ? 'cyberpunk' : 'dark');
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setActiveModal(null);
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setActiveModal(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    // Clear localStorage on logout
    localStorage.removeItem('anicore_user');
    localStorage.removeItem('anicore_isLoggedIn');
  };

  // Show loading screen while initializing
  if (isLoading) {
    return (
      <div className={`app ${theme}`}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
          color: '#fff'
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid rgba(255, 255, 255, 0.1)',
              borderTop: '4px solid #ff6b6b',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p>Loading AniCore...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className={`app ${theme}`}>
        <Routes>
          {/* Auth Routes - No Header */}
          <Route 
            path="/login" 
            element={<LoginPage onLogin={handleLogin} />} 
          />
          <Route 
            path="/signup" 
            element={<SignupPage onSignup={handleSignup} />} 
          />
          
          {/* Main App Routes - With Header */}
          <Route 
            path="/*" 
            element={
              <>
                <Header
                  theme={theme}
                  toggleTheme={toggleTheme}
                  isLoggedIn={isLoggedIn}
                  user={user}
                  handleLogout={handleLogout}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  searchResults={searchResults}
                  showSearchResults={showSearchResults}
                  setShowSearchResults={setShowSearchResults}
                  setActiveModal={setActiveModal}
                />

                {activeModal === 'login' && (
                  <LoginModal
                    onClose={() => setActiveModal(null)}
                    onLogin={handleLogin}
                    onSwitchToSignup={() => setActiveModal('signup')}
                  />
                )}
                {activeModal === 'signup' && (
                  <SignupModal
                    onClose={() => setActiveModal(null)}
                    onSignup={handleSignup}
                    onSwitchToLogin={() => setActiveModal('login')}
                  />
                )}

                <Routes>
                  <Route 
                    path="/" 
                    element={
                      <HomePage 
                        theme={theme} 
                        isLoggedIn={isLoggedIn} 
                        setActiveModal={setActiveModal} 
                      />
                    } 
                  />
                  <Route path="/explore" element={<ExplorePage />} />
                  <Route 
                    path="/list" 
                    element={
                      <ListPage 
                        isLoggedIn={isLoggedIn} 
                        user={user} 
                      />
                    } 
                  />
                  <Route path="/watch" element={<WatchPage />} />
                  <Route 
                    path="/profile" 
                    element={
                      <ProfilePage 
                        user={user} 
                        onLogout={handleLogout} 
                        isLoggedIn={isLoggedIn} 
                      />
                    } 
                  />
                </Routes>
              </>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;