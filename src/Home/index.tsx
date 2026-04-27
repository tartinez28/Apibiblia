import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './style.css';

interface Verse {
  verse: number;
  text: string;
  book?: string;
  chapter?: number;
}

const books = [
  { name: 'Daniel', value: 'daniel' },
  { name: 'Génesis', value: 'genesis' },
  { name: 'Éxodo', value: 'exodus' },
  { name: 'Levítico', value: 'leviticus' },
  { name: 'Números', value: 'numbers' },
  { name: 'Deuteronomio', value: 'deuteronomy' },
];

const Home: React.FC = () => {
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Verse[]>([]);
  const [search, setSearch] = useState('');
  const [filteredVerses, setFilteredVerses] = useState<Verse[]>([]);
  const [selectedBook, setSelectedBook] = useState('daniel');
  const [selectedChapter, setSelectedChapter] = useState(1);

  useEffect(() => {
    fetchVerses();
    const stored = localStorage.getItem('favorites');
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, [selectedBook, selectedChapter]);

  useEffect(() => {
    const filtered = verses.filter(verse =>
      verse.text.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredVerses(filtered);
  }, [search, verses]);

  const fetchVerses = () => {
    setLoading(true);
    fetch(`https://bible-api.com/${selectedBook}%20${selectedChapter}?single_chapter_book_matching=indifferent`)
      .then(response => response.json())
      .then(data => {
        setVerses(data.verses || []);
        setFilteredVerses(data.verses || []);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  };

  const toggleFavorite = (verse: Verse) => {
    const isFav = favorites.some(fav => fav.verse === verse.verse && fav.book === selectedBook && fav.chapter === selectedChapter);
    let newFavorites;
    if (isFav) {
      newFavorites = favorites.filter(fav => !(fav.verse === verse.verse && fav.book === selectedBook && fav.chapter === selectedChapter));
    } else {
      newFavorites = [...favorites, { ...verse, book: selectedBook, chapter: selectedChapter }];
    }
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="home">
      <h1>Inicio - {books.find(b => b.value === selectedBook)?.name} {selectedChapter}</h1>
      <div className="filters">
        <select value={selectedBook} onChange={(e) => setSelectedBook(e.target.value)}>
          {books.map(book => (
            <option key={book.value} value={book.value}>{book.name}</option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          max="50"
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(parseInt(e.target.value))}
        />
        <input
          type="text"
          placeholder="Buscar versículos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search"
        />
      </div>
      <div className="verse-grid">
        {filteredVerses.map(verse => (
          <div key={verse.verse} className="verse-card">
            <Link to={`/verse/${verse.verse}`} className="verse-link">
              <h3>Versículo {verse.verse}</h3>
              <p>{verse.text.substring(0, 100)}...</p>
            </Link>
            <button onClick={() => toggleFavorite(verse)}>
              {favorites.some(fav => fav.verse === verse.verse && fav.book === selectedBook && fav.chapter === selectedChapter) ? 'Quitar Favorito' : 'Agregar Favorito'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;