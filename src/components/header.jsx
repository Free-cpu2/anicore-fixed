// src/components/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoSvg from '../assets/logo.svg';

const Header = ({
    theme,
    toggleTheme,
    isLoggedIn,
    user,
    handleLogout,
    searchQuery,
    setSearchQuery,
    searchResults,
    showSearchResults,
    setShowSearchResults,
    setActiveModal
}) => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const searchRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSearchResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [setShowSearchResults]);

    const getCurrentModeLabel = () => {
        switch (theme) {
            case 'dark':
                return 'Dark';
            case 'cyberpunk':
                return 'Cyberpunk';
            case 'classic':
                return 'Classic';
            default:
                return 'Dark';
        }
    };

    const isActiveLink = (path) => {
        return location.pathname === path;
    };

    return (
        <header className={`header ${theme}`}>
            <div className="container header-container">
                <Link to="/" className="logo">
                    <img src={logoSvg} alt="AniCore Logo" />
                    ANICORE
                </Link>
                <div className={`mobile-menu-toggle ${showMobileMenu ? 'active' : ''}`} onClick={() => setShowMobileMenu(!showMobileMenu)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div className={`nav-wrapper ${showMobileMenu ? 'show' : ''}`}>
                    <nav className="nav-links">
                        <Link 
                            to="/list" 
                            className={isActiveLink('/list') ? 'active' : ''}
                            onClick={() => setShowMobileMenu(false)}
                        >
                            My list
                        </Link>
                        <Link 
                            to="/explore" 
                            className={isActiveLink('/explore') ? 'active' : ''}
                            onClick={() => setShowMobileMenu(false)}
                        >
                            Explore
                        </Link>
                        <Link 
                            to="/" 
                            className={isActiveLink('/') ? 'active' : ''}
                            onClick={() => setShowMobileMenu(false)}
                        >
                            Home
                        </Link>
                    </nav>
                    <div className="search-bar" ref={searchRef}>
                        <i className="fas fa-search"></i>
                        <input
                            type="text"
                            placeholder="Search Anime..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {showSearchResults && (
                            <div className="search-results">
                                {searchResults.length > 0 ? (
                                    searchResults.map(anime => (
                                        <Link 
                                            key={anime.id} 
                                            to={`/watch?video=${encodeURIComponent(anime.videoUrl)}&title=${encodeURIComponent(anime.title)}&total=${anime.episodes}`}
                                            className="search-result-item" 
                                            onClick={() => setShowSearchResults(false)}
                                        >
                                            <img src={anime.image} alt={anime.title} />
                                            <div>
                                                <h4>{anime.title}</h4>
                                                <p>{anime.genre}</p>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <div className="no-results">No results found for "{searchQuery}"</div>
                                )}
                            </div>
                        )}
                    </div>
                    <div className="user-actions">
                        <div className="modes-selector">
                            <button className="mode-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                                {theme === 'cyberpunk' ? (
                                    <i className="fas fa-microchip"></i>
                                ) : theme === 'classic' ? (
                                    <i className="fas fa-book"></i>
                                ) : (
                                    <i className="fas fa-moon"></i>
                                )}
                                <span className="mode-label">{getCurrentModeLabel()}</span>
                            </button>
                        </div>

                        <button className="theme-toggle" onClick={toggleTheme}>
                            {theme === 'dark' ? <i className="fas fa-bolt"></i> : <i className="fas fa-moon"></i>}
                        </button>
                        {isLoggedIn ? (
                            <div className="user-profile-dropdown">
                                <div className="user-profile">
                                    <img src="https://i.pravatar.cc/40" alt="User" />
                                    <span>{user?.username}</span>
                                </div>
                                <div className="dropdown-menu">
                                    <Link to="/profile">Profile</Link>
                                    <a href="#">Settings</a>
                                    <a href="#" onClick={handleLogout}>Logout</a>
                                </div>
                            </div>
                        ) : (
                            <div className="auth-buttons">
                                <Link to="/signup" className="btn-sign-up">Sign Up</Link>
                                <Link to="/login" className="btn-log-in">Log In</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;