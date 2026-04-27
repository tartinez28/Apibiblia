import React, { useState, useEffect } from 'react';
import './style.css';

interface Verse {
  verse: number;
  text: string;
  book: string;
  chapter: number;
}

const Favorito: React.FC = () => {
  const [favorites, setFavorites] = useState<Verse[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  const removeFavorite = (fav: Verse) => {
    const newFavorites = favorites.filter(f => !(f.verse === fav.verse && f.book === fav.book && f.chapter === fav.chapter));
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  return (
    <div className="favorito">
      <h1>Favoritos</h1>
      {favorites.length === 0 ? (
        <p>No hay favoritos.</p>
      ) : (
        <ul className="favorite-list">
          {favorites.map(fav => (
            <li key={fav.verse} className="favorite-item">
              <strong>{fav.book} {fav.chapter}:{fav.verse}</strong> {fav.text}
              <button onClick={() => removeFavorite(fav)}>Quitar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Favorito;