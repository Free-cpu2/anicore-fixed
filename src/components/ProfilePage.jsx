import React, { useState, useEffect } from 'react';
import './ProfilePage.css'; 

const ProfilePage = ({ user, onLogout, isLoggedIn }) => {
  const [activeTab, setActiveTab] = useState('profile'); 
  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    avatar: null,
    bio: '',
    favoriteGenres: []
  });
  const [newAvatar, setNewAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  // Default avatar placeholder
  const defaultAvatar = 'https://i.pravatar.cc/150?img=1';

  useEffect(() => {
    if (user) {
      setProfileData({
        username: user.username || user.name || 'User',
        email: user.email || '',
        avatar: user.avatar || null,
        bio: user.bio || 'Tell us about yourself...',
        favoriteGenres: user.favoriteGenres || []
      });
      setAvatarPreview(user.avatar || defaultAvatar);
    }
  }, [user]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenreChange = (genre) => {
    setProfileData(prev => {
      const newGenres = prev.favoriteGenres.includes(genre)
        ? prev.favoriteGenres.filter(g => g !== genre)
        : [...prev.favoriteGenres, genre];
      return { ...prev, favoriteGenres: newGenres };
    });
  };

  const handleSaveProfile = () => {
    alert('Profile saved! (This is a simulation)');
    console.log('Saving profile data:', profileData);
    setNewAvatar(null);
  };

  const handleSaveSettings = () => {
    alert('Settings saved! (This is a simulation)');
    console.log('Saving settings');
  };

  const watchlistItems = [
    { id: 1, title: 'Fullmetal Alchemist: Brotherhood', status: 'Completed', rating: 9.1, image: 'https://resizing.flixster.com/D5mLRg__QUp4UEhtOwifL9pcTYU=/206x305/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9065121_b_v8_aa.jpg' },
    { id: 2, title: 'Demon Slayer: Mugen Train', status: 'Watching', rating: 8.7, image: 'https://a.storyblok.com/f/178900/2000x3000/f0e97a5182/demon-slayer-kimetsu-no-yaiba-the-movie_-mugen-train-key-art.png/m/filters:quality(95)format(webp)' },
    { id: 3, title: 'Kaiju No. 8', status: 'Plan to Watch', rating: 7.8, image: 'https://m.media-amazon.com/images/M/MV5BM2VmNTc3OWQtOTVmMy00MGZlLTk3N2QtM2YwZDE5MWVjZmM5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
  ];

  if (!isLoggedIn || !user) {
    return (
      <div className="profile-page">
        <div className="container">
          <div className="not-logged-in">
            <h2>Please log in to view your profile</h2>
            <p>You need to be logged in to access your profile page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar-section">
            <div className="avatar-wrapper">
              <img 
                src={avatarPreview || defaultAvatar} 
                alt="Profile Avatar" 
                className="profile-avatar"
              />
              <label htmlFor="avatar-upload" className="change-avatar-btn">
                Change Avatar
              </label>
              <input 
                type="file" 
                id="avatar-upload" 
                accept="image/*" 
                onChange={handleAvatarChange} 
                style={{ display: 'none' }} 
              />
            </div>
            <h1 className="username">{profileData.username}</h1>
            <p className="user-email">{profileData.email}</p>
          </div>
          
          <div className="profile-tabs">
            <button 
              className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              Profile
            </button>
            <button 
              className={`tab-btn ${activeTab === 'watchlist' ? 'active' : ''}`}
              onClick={() => setActiveTab('watchlist')}
            >
              My Watchlist
            </button>
            <button 
              className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              Settings
            </button>
            <button 
              className="logout-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </div>
        </div>

        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="profile-tab">
              <h2>Edit Profile</h2>
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input 
                  type="text" 
                  id="username" 
                  name="username" 
                  value={profileData.username} 
                  onChange={handleInputChange} 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={profileData.email} 
                  onChange={handleInputChange} 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea 
                  id="bio" 
                  name="bio" 
                  value={profileData.bio} 
                  onChange={handleInputChange} 
                  rows="4"
                />
              </div>
              
              <div className="form-group">
                <label>Favorite Genres</label>
                <div className="genre-checkboxes">
                  {['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Romance', 'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural'].map(genre => (
                    <label key={genre} className="checkbox-label">
                      <input 
                        type="checkbox" 
                        checked={profileData.favoriteGenres.includes(genre)}
                        onChange={() => handleGenreChange(genre)}
                      />
                      {genre}
                    </label>
                  ))}
                </div>
              </div>
              
              <button className="save-btn" onClick={handleSaveProfile}>
                Save Profile
              </button>
            </div>
          )}

          {activeTab === 'watchlist' && (
            <div className="watchlist-tab">
              <h2>My Watchlist</h2>
              <div className="watchlist-items">
                {watchlistItems.length > 0 ? (
                  watchlistItems.map(item => (
                    <div key={item.id} className="watchlist-item">
                      <img src={item.image} alt={item.title} className="watchlist-item-image" />
                      <div className="watchlist-item-details">
                        <h3>{item.title}</h3>
                        <p>Status: {item.status}</p>
                        <p>Rating: ⭐ {item.rating}</p>
                        <div className="item-actions">
                          <button className="btn-secondary">Edit</button>
                          <button className="btn-danger">Remove</button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>Your watchlist is empty. Start adding some anime!</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-tab">
              <h2>Account Settings</h2>
              <div className="setting-item">
                <label>
                  <input type="checkbox" defaultChecked /> 
                  Enable notifications
                </label>
              </div>
              <div className="setting-item">
                <label>
                  <input type="checkbox" /> 
                  Auto-play next episode
                </label>
              </div>
              <div className="setting-item">
                <label>
                  <input type="checkbox" defaultChecked /> 
                  Show subtitles by default
                </label>
              </div>
              <div className="setting-item">
                <label>Theme</label>
                <select>
                  <option>Dark</option>
                  <option>Light</option>
                  <option>Cyberpunk</option>
                </select>
              </div>
              <button className="save-btn" onClick={handleSaveSettings}>
                Save Settings
              </button>
              
              <div className="danger-zone">
                <h3>Danger Zone</h3>
                <button className="btn-danger">Delete Account</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;