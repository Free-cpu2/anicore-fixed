
import React from 'react';

const AnimeCard = ({ anime }) => { 
  const handleWatchClick = (e) => {
    e.stopPropagation();

    const videoUrl = anime.videoUrl || '/videos/default.mp4'; 

    window.location.href = `/watch.html?video=${encodeURIComponent(videoUrl)}&title=${encodeURIComponent(anime.title)}&id=${anime.id}`;
  };

  return (
    <div className="anime-card">
      <div className="anime-card-image">
        <img src={anime.image} alt={anime.title} /> 
        <div className="anime-rating">
          <i className="fas fa-star"></i> {anime.rating} 
        </div>
      </div>
      <div className="anime-card-content">
        <h3 className="anime-title">{anime.title}</h3> 
        <p className="anime-info">{anime.genre}</p> 
        <button className="watch-button" onClick={handleWatchClick}>
          <i className="fas fa-play"></i> Watch online
        </button>
      </div>
    </div>
  );
};

export default AnimeCard;
