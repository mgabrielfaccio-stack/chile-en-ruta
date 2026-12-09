
import { useState } from "react";
import destinosChile from "./data/destinos.js";

export default function App() {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");

  const categorias = [
    "Todos",
    ...new Set(destinosChile.map((d) => d.categoria)),
  ];

  const destinosFiltrados = destinosChile.filter((destino) => {
    const texto = `${destino.nombre} ${destino.region} ${destino.categoria} ${destino.descripcion}`.toLowerCase();

    const coincideBusqueda = texto.includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaActiva === "Todos" ||
      destino.categoria === categoriaActiva;

    return coincideBusqueda && coincideCategoria;
  });

  const imagenes = [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
  ];

  return (
    <>
      <header className="header">
        <a href="#" className="brand">
          <span className="brand-mark">✦</span>
          CHILE <b>EN RUTA</b>
        </a>
        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#destinos">Destinos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="eyebrow light">DESCUBRE CHILE DE NORTE A SUR</p>
          <h1>Chile está lleno de lugares <em>por descubrir.</em></h1>
          <p>
            Desde el desierto de Atacama hasta los paisajes de la Patagonia.
            Encuentra destinos, naturaleza, cultura y experiencias únicas.
          </p>
          <a href="#destinos" className="button button-light">
            EXPLORAR DESTINOS →
          </a>
        </div>
        <div className="hero-note">Arica · Punta Arenas · Todo Chile</div>
      </section>

      <section className="section intro" id="nosotros">
        <div className="intro-label">
          <span className="eyebrow">NUESTRA RUTA</span>
          <span className="line"></span>
        </div>
        <div className="intro-copy">
          <h2>Un país extraordinario merece ser <em>descubierto.</em></h2>
          <p>
            Chile en Ruta nace para conectar a las personas con los rincones
            de nuestro país. Queremos mostrar no solo los destinos conocidos,
            sino también esos lugares maravillosos que todavía esperan ser
            descubiertos.
          </p>
        </div>
      </section>

      <section className="section destinations" id="destinos">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORA EL TERRITORIO</p>
            <h2>Destinos de Chile</h2>
          </div>
          <p>
            Desde el extremo norte hasta el sur austral. Tu próxima aventura
            comienza aquí.
          </p>
        </div>

        <div className="filters">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Busca un destino, región o experiencia..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div className="category-list">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                className={`filter ${categoriaActiva === categoria ? "active" : ""}`}
                onClick={() => setCategoriaActiva(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>
        </div>

        <p className="region">
          {destinosFiltrados.length} destinos para descubrir
        </p>

        <div className="destination-grid">
          {destinosFiltrados.map((destino, index) => (
            <article className="destination-card" key={`${destino.nombre}-${index}`}>
              <div className="card-image">
                <img
                  src={imagenes[index % imagenes.length]}
                  alt={`Paisaje de ${destino.nombre}`}
                  loading="lazy"
                />
                <span className="card-category">{destino.categoria}</span>
              </div>
              <div className="card-body">
                <span className="region">📍 {destino.region}</span>
                <h3>{destino.nombre}</h3>
                <p>{destino.descripcion}</p>
                <span>Descubre este destino →</span>
              </div>
            </article>
          ))}
        </div>

        {destinosFiltrados.length === 0 && (
          <p className="empty">
            No encontramos destinos con esa búsqueda. Intenta con otra palabra.
          </p>
        )}
      </section>

      <section className="quote-band">
        <p>
          “Viajar es descubrir que nuestro país tiene mucho más por ofrecer
          de lo que imaginamos.”
        </p>
      </section>

      <section className="section contact" id="contacto">
        <div className="contact-copy">
          <p className="eyebrow">SEAMOS PARTE DE ESTA RUTA</p>
          <h2>Chile se descubre entre todos.</h2>
          <p>
            Queremos visibilizar destinos, emprendimientos y experiencias
            turísticas de cada rincón de Chile.
          </p>
        </div>
        <div>
          <p>
            ¿Tienes un destino que merece ser conocido? ¿Ofreces una
            experiencia turística? Chile en Ruta quiere mostrarlo.
          </p>
          <p className="contact-detail">
            🇨🇱 Un proyecto para descubrir todo Chile.
          </p>
        </div>
      </section>

      <footer className="footer">
        <a href="#" className="brand brand-footer">
          <span className="brand-mark">✦</span>
          CHILE <b>EN RUTA</b>
        </a>
        <span>Descubre Chile de norte a sur.</span>
        <small>© 2026 Chile en Ruta</small>
      </footer>
    </>
  );
}
