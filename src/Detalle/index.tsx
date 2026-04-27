import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './style.css';

interface Verse {
  verse: number;
  text: string;
}

const Detalle: React.FC = () => {
  const { verseId } = useParams<{ verseId: string }>();
  const [verse, setVerse] = useState<Verse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Asumiendo que el verseId es book-chapter-verse, pero para simplicidad, hardcode Daniel 1
    fetch('https://bible-api.com/daniel%201?single_chapter_book_matching=indifferent')
      .then(response => response.json())
      .then(data => {
        const foundVerse = data.verses.find((v: Verse) => v.verse === parseInt(verseId || '1'));
        setVerse(foundVerse || null);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, [verseId]);

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!verse) {
    return <div>Versículo no encontrado.</div>;
  }

  return (
    <div className="detalle">
      <h1>Detalle del Versículo</h1>
      <div className="verse-detail">
        <h2>Daniel 1:{verse.verse}</h2>
        <p className="verse-text">{verse.text}</p>
      </div>
    </div>
  );
};

export default Detalle;