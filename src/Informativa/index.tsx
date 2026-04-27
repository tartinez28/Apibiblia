import React from 'react';
import './style.css';

const Informativa: React.FC = () => {
  return (
    <div className="informativa">
      <h1>Información sobre la Biblia y la API</h1>
      <section>
        <h2>Sobre la Biblia</h2>
        <p>La Biblia es un conjunto de libros sagrados en el cristianismo y el judaísmo. Contiene enseñanzas, historias y profecías.</p>
        <p>Está dividida en el Antiguo Testamento y el Nuevo Testamento.</p>
        <p>El Antiguo Testamento incluye libros como Génesis, Éxodo, Salmos, etc.</p>
        <p>El Nuevo Testamento incluye los Evangelios, Hechos, Epístolas y Apocalipsis.</p>
      </section>
      <section>
        <h2>Sobre la API</h2>
        <p>Esta aplicación utiliza la API gratuita de <a href="https://bible-api.com" target="_blank" rel="noopener noreferrer">Bible API</a>.</p>
        <p>Devuelve un objeto JSON con información del capítulo, incluyendo una lista de versículos con número y texto.</p>
      </section>
      <section>
        <h2>Tecnologías Usadas</h2>
        <ul>
          <li><strong>React:</strong> Biblioteca para construir interfaces de usuario.</li>
          <li><strong>TypeScript:</strong> Superset de JavaScript con tipos estáticos.</li>
          <li><strong>Vite:</strong> Herramienta de construcción rápida para desarrollo web.</li>
          <li><strong>React Router:</strong> Para navegación entre páginas.</li>
          <li><strong>Fetch API:</strong> Para hacer peticiones HTTP a la API.</li>
          <li><strong>LocalStorage:</strong> Para almacenar favoritos localmente.</li>
        </ul>
      </section>
      <section>
        <h2>Ejemplo de Respuesta de la API</h2>
        <p>La API devuelve un objeto JSON como este:</p>
        <pre>
{`{
  "reference": "Daniel 1",
  "verses": [
    {
      "verse": 1,
      "text": "En el año tercero del reinado de Joacim, rey de Judá, vino Nabucodonosor, rey de Babilonia, a Jerusalén, y la sitió."
    },
    // ... más versículos
  ],
  "text": "Texto completo del capítulo...",
  "translation_id": " Reina-Valera 1960",
  "translation_name": "Reina Valera 1960",
  "translation_note": "Public Domain"
}`}
        </pre>
      </section>
    </div>
  );
};

export default Informativa;