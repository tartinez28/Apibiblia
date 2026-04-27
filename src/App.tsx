import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Favorito from './Favorito';
import Informativa from './Informativa';
import Usuario from './Usuario';
import Original from './Original';
import Detalle from './Detalle';
import './App.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <nav className="menu">
          <Link to="/">Home</Link>
          <Link to="/favorito">Favorito</Link>
          <Link to="/informativa">Informativa</Link>
          <Link to="/usuario">Usuario</Link>
          <Link to="/original">Original</Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorito" element={<Favorito />} />
            <Route path="/informativa" element={<Informativa />} />
            <Route path="/usuario" element={<Usuario />} />
            <Route path="/original" element={<Original />} />
            <Route path="/verse/:verseId" element={<Detalle />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
