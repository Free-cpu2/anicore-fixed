import React from 'react';
import { useParams } from 'react-router-dom'; 

const WatchPage = () => {
  const { animeId } = useParams(); 

  return (
    <div>
      <h1>Watching Anime ID: {animeId}</h1>
      <p>Video player for anime {animeId} would go here.</p>
    </div>
  );
};

export default WatchPage;