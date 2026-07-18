"use client";

import Image from "next/image";
import { useState } from "react";

interface Pelicula {
  id: number;
  titulo: string;
  anio: number;
  imagen: string;
  sinopsis: string;
  director: string;
  calificacion: number;
}

interface ModalProps {
  pelicula: Pelicula;
  onClose: () => void;
}

interface MovieCardProps {
  pelicula: Pelicula;
  onSelect: (pelicula: Pelicula) => void;
}

const peliculas: Pelicula[] = [
  {
    id: 1,
    titulo: "Horizonte Azul",
    anio: 2021,
    imagen: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80",
    sinopsis: "Una fotografa viaja a una isla remota y descubre una comunidad que protege un antiguo faro.",
    director: "Lucia Moreno",
    calificacion: 8.7,
  },
  {
    id: 2,
    titulo: "Codigo Medianoche",
    anio: 2023,
    imagen: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=600&q=80",
    sinopsis: "Un equipo de programadores debe detener un ataque digital antes del amanecer.",
    director: "Mateo Rivas",
    calificacion: 9.1,
  },
  {
    id: 3,
    titulo: "Ruta 17",
    anio: 2020,
    imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
    sinopsis: "Dos hermanos recorren el pais para entregar una carta que puede cambiar su historia familiar.",
    director: "Elena Duarte",
    calificacion: 8.3,
  },
  {
    id: 4,
    titulo: "La Ultima Orbita",
    anio: 2024,
    imagen: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=600&q=80",
    sinopsis: "Una astronauta queda aislada y debe elegir entre volver a casa o salvar una estacion cientifica.",
    director: "Nicolas Vega",
    calificacion: 9.4,
  },
];

function MovieCard({ pelicula, onSelect }: MovieCardProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onSelect(pelicula)}
      style={{
        padding: 0,
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        overflow: "hidden",
        background: "#fff",
        cursor: "pointer",
        textAlign: "left",
        boxShadow: "0 2px 8px rgba(0,63,127,.08)",
      }}
    >
      <Image
        src={pelicula.imagen}
        alt={pelicula.titulo}
        width={600}
        height={360}
        style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }}
      />
      <div style={{ padding: "16px" }}>
        <h3 style={{ margin: "0 0 6px", color: "#001f3f", fontSize: "1rem" }}>
          {pelicula.titulo}
        </h3>
        <p style={{ margin: 0, color: "#5a6a7e", fontSize: ".85rem" }}>{pelicula.anio}</p>
      </div>
    </button>
  );
}

function MovieModal({ pelicula, onClose }: ModalProps): React.JSX.Element {
  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 20,
        display: "grid",
        placeItems: "center",
        padding: "20px",
        background: "rgba(0, 31, 63, .68)",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-modal-title"
        onClick={(event) => event.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "620px",
          background: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,.25)",
        }}
      >
        <Image
          src={pelicula.imagen}
          alt={pelicula.titulo}
          width={620}
          height={360}
          style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }}
        />
        <div style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
            <div>
              <h3 id="movie-modal-title" style={{ color: "#001f3f", margin: "0 0 4px" }}>
                {pelicula.titulo}
              </h3>
              <p style={{ margin: 0, color: "#5a6a7e" }}>
                {pelicula.anio} | Dir. {pelicula.director}
              </p>
            </div>
            <strong style={{ color: "#003f7f" }}>{pelicula.calificacion}/10</strong>
          </div>
          <p style={{ color: "#1a2332", lineHeight: 1.6, margin: "18px 0 0" }}>
            {pelicula.sinopsis}
          </p>
          <button
            type="button"
            onClick={onClose}
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              background: "#003f7f",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 700,
            }}
          >
            Cerrar
          </button>
        </div>
      </section>
    </div>
  );
}

export default function MovieGallery(): React.JSX.Element {
  const [seleccionada, setSeleccionada] = useState<Pelicula | null>(null);

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "18px",
        }}
      >
        {peliculas.map((pelicula: Pelicula) => (
          <MovieCard key={pelicula.id} pelicula={pelicula} onSelect={setSeleccionada} />
        ))}
      </div>

      {seleccionada && (
        <MovieModal pelicula={seleccionada} onClose={() => setSeleccionada(null)} />
      )}
    </div>
  );
}
