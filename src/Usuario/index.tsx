import React, { useState } from 'react';
import './style.css';

const Usuario: React.FC = () => {
  const [name, setName] = useState('');

  return (
    <div className="usuario">
      <h1>Usuario</h1>
      <label>
        Nombre:
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <p>Hola, {name || 'Usuario'}!</p>
    </div>
  );
};

export default Usuario;