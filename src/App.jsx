
import React, { useEffect, useState } from "react";
import { supabase } from "../supabase.ts";

const destinosChile = [
  { name: "Arica", region: "Arica y Parinacota", description: "Playas y cultura ancestral." },
  { name: "San Pedro de Atacama", region: "Antofagasta", description: "Desierto, géiseres y salares." },
  { name: "Iquique", region: "Tarapacá", description: "Costa, historia y aventura." },
  { name: "Bahía Inglesa", region: "Atacama", description: "Playas de aguas turquesas." },
  { name: "Valle del Elqui", region: "Coquimbo", description: "Naturaleza y astroturismo." },
  { name: "Valparaíso", region: "Valparaíso", description: "Arte, cultura y patrimonio." },
  { name: "Santiago", region: "Metropolitana", description: "Gastronomía y cordillera." },
  { name: "Rengo", region: "O'Higgins", description: "Viñedos y tradiciones rurales." },
  { name: "Valle del Maule", region: "Maule", description: "Vinos y paisajes cordilleranos." },
  { name: "Cobquecura", region: "Ñuble", description: "Costa y naturaleza." },
  { name: "Lago Lanalhue", region: "Biobío", description: "Lagos y bosques." },
  { name: "Pucón", region: "La Araucanía", description: "Volcanes y aventura." },
  { name: "Valdivia", region: "Los Ríos", description: "Ríos y gastronomía." },
  { name: "Puerto Varas", region: "Los Lagos", description: "Lagos y volcanes." },
  { name: "Parque Nacional Queulat", region: "Aysén", description: "Glaciares y Patagonia." },
  { name: "Torres del Paine", region: "Magallanes", description: "Montañas y glaciares." }
];

export default function App() {
  const [destinos, setDestinos] = useState(destinosChile);
  const [busqueda, setBusqueda] = useState("");

  const filtrados = destinos.filter(d =>
    `${d.name} ${d.region}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <main>
      <header className="hero">
        <p>DESCUBRE CHILE DE OTRA MANERA</p>
        <h1>Chile en Ruta 🇨🇱</h1>
        <p>De Arica a Punta Arenas. Miles de historias, un solo destino: Chile.</p>
        <a href="#destinos" className="button">Explorar Chile</a>
      </header>

      <section className="intro">
        <h2>Hay un Chile que todavía no conoces</h2>
        <p>Descubre lugares increíbles, sabores auténticos y experiencias inolvidables.</p>
      </section>

      <section id="destinos" className="destinations">
        <h2>Explora Chile de norte a sur</h2>
        <input
          type="search"
          placeholder="Buscar ciudad o región..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />

        <div className="destination-grid">
          {filtrados.map((d, i) => (
            <article className="destination-card" key={i}>
              <p>📍 {d.region}</p>
              <h3>{d.name}</h3>
              <p>{d.description}</p>
            </article>
          ))}
        </div>

        {filtrados.length === 0 && <p>No encontramos destinos.</p>}
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Chile en Ruta · Descubre, conecta y viaja.</p>
      </footer>
    </main>
  );
}
