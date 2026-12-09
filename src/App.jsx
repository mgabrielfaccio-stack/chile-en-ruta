import React, { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../supabase.ts";

export default function App() {
  const [destinos, setDestinos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {
    async function cargarDestinos() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from("destinations")
        .select("id, name, region, short_description, image_url")
        .eq("published", true)
        .order("featured", { ascending: false });

      if (!error && data) setDestinos(data);
    }

    cargarDestinos();
  }, []);

  async function enviarConsulta(e) {
    e.preventDefault();
    setEstado("Enviando...");

    if (!supabase) {
      setEstado("La conexión con Supabase todavía no está configurada.");
      return;
    }

    const { error } = await supabase.from("inquiries").insert({
      name: nombre,
      email,
      message: mensaje
    });

    if (error) {
      setEstado("No se pudo enviar. Intenta nuevamente.");
    } else {
      setEstado("¡Consulta enviada! Gracias por escribirnos.");
      setNombre("");
      setEmail("");
      setMensaje("");
    }
  }

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">DESCUBRE CHILE DE OTRA MANERA</p>
        <h1>Chile en Ruta</h1>
        <p>Viajes, experiencias y destinos que merecen ser descubiertos.</p>
        <a href="#destinos" className="button">Explorar destinos</a>
      </header>

      <section className="intro">
        <h2>Hay un Chile que todavía no conoces</h2>
        <p>
          Te invitamos a descubrir lugares, sabores, paisajes y experiencias
          auténticas a lo largo de nuestro país.
        </p>
      </section>

      <section id="destinos" className="destinations">
        <h2>Destinos para descubrir</h2>

        {destinos.length === 0 ? (
          <p>Estamos preparando nuestros primeros destinos. ¡Pronto habrá novedades!</p>
        ) : (
          <div className="destination-grid">
            {destinos.map((destino) => (
              <article className="destination-card" key={destino.id}>
                {destino.image_url && (
                  <img src={destino.image_url} alt={destino.name} />
                )}
                <div>
                  <h3>{destino.name}</h3>
                  <p>{destino.region}</p>
                  <p>{destino.short_description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="contact">
        <h2>Conversemos</h2>
        <p>¿Quieres conocer un destino o proponer una experiencia?</p>

        <form onSubmit={enviarConsulta}>
          <input
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Tu correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Escribe tu mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            required
          />
          <button type="submit">Enviar consulta</button>
        </form>

        {estado && <p>{estado}</p>}
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Chile en Ruta · Descubre, conecta y viaja.</p>
      </footer>
    </main>
  );
}
