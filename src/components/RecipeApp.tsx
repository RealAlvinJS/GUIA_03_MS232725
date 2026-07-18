"use client";

import { useState } from "react";
import Image from "next/image";
import recetasJson from "../data/recetas.json";

interface Ingrediente {
  nombre: string;
  cantidad: string;
}

interface Receta {
  id: number;
  nombre: string;
  imagen: string;
  tiempoPreparacion: number;
  categoria: string;
  ingredientes: Ingrediente[];
  pasos: string[];
}

interface IngredienteProps {
  ingrediente: Ingrediente;
}

interface RecetaCardProps {
  receta: Receta;
  onSelect: (receta: Receta) => void;
}

const recetasData: Receta[] = recetasJson;

const categorias: string[] = [
  "todas",
  ...Array.from(new Set(recetasData.map((receta: Receta) => receta.categoria))),
];

function IngredienteItem({ ingrediente }: IngredienteProps): React.JSX.Element {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "12px",
        padding: "8px 0",
        borderBottom: "1px solid var(--border)",
        fontSize: ".88rem",
      }}
    >
      <span style={{ color: "var(--text-body)", fontWeight: 600 }}>{ingrediente.nombre}</span>
      <span style={{ color: "var(--text-secondary)" }}>{ingrediente.cantidad}</span>
    </li>
  );
}

function RecetaCard({ receta, onSelect }: RecetaCardProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onSelect(receta)}
      style={{
        padding: 0,
        border: "1px solid var(--border)",
        borderRadius: "12px",
        overflow: "hidden",
        background: "var(--bg-card)",
        cursor: "pointer",
        textAlign: "left",
        boxShadow: "0 2px 8px var(--shadow)",
      }}
    >
      <Image
        src={receta.imagen}
        alt={receta.nombre}
        width={400}
        height={220}
        style={{ width: "100%", height: "160px", objectFit: "cover", display: "block" }}
      />
      <div style={{ padding: "14px" }}>
        <span
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
            padding: "2px 8px",
            borderRadius: "4px",
            fontSize: ".7rem",
            fontWeight: 700,
            textTransform: "capitalize",
          }}
        >
          {receta.categoria}
        </span>
        <h3 style={{ margin: "10px 0 6px", color: "var(--text-primary)", fontSize: "1rem" }}>
          {receta.nombre}
        </h3>
        <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: ".85rem" }}>
          {receta.tiempoPreparacion} min
        </p>
      </div>
    </button>
  );
}

function PanelDetalle({
  receta,
  onClose,
}: {
  receta: Receta;
  onClose: () => void;
}): React.JSX.Element {
  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "min(420px, 100%)",
        height: "100vh",
        background: "var(--bg-card)",
        boxShadow: "-8px 0 30px var(--shadow)",
        zIndex: 60,
        overflowY: "auto",
        padding: "24px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
          marginBottom: "16px",
        }}
      >
        <div>
          <h3 style={{ margin: "0 0 4px", color: "var(--text-primary)" }}>{receta.nombre}</h3>
          <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: ".88rem" }}>
            {receta.categoria} · {receta.tiempoPreparacion} min
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar panel"
          style={{
            background: "var(--bg-danger)",
            color: "var(--danger)",
            border: "1px solid var(--danger)",
            borderRadius: "8px",
            padding: "6px 12px",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Cerrar
        </button>
      </div>

      <Image
        src={receta.imagen}
        alt={receta.nombre}
        width={420}
        height={240}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      />

      <h4 style={{ color: "var(--text-primary)", margin: "0 0 8px" }}>Ingredientes</h4>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px" }}>
        {receta.ingredientes.map((ingrediente: Ingrediente) => (
          <IngredienteItem key={ingrediente.nombre} ingrediente={ingrediente} />
        ))}
      </ul>

      <h4 style={{ color: "var(--text-primary)", margin: "0 0 8px" }}>Pasos</h4>
      <ol style={{ margin: 0, paddingLeft: "18px", color: "var(--text-body)", lineHeight: 1.6 }}>
        {receta.pasos.map((paso: string, index: number) => (
          <li key={`${receta.id}-paso-${index}`} style={{ marginBottom: "8px" }}>
            {paso}
          </li>
        ))}
      </ol>
    </aside>
  );
}

export default function RecipeApp(): React.JSX.Element {
  const [categoria, setCategoria] = useState<string>("todas");
  const [busqueda, setBusqueda] = useState<string>("");
  const [seleccionada, setSeleccionada] = useState<Receta | null>(null);

  const recetasFiltradas: Receta[] = recetasData.filter((receta: Receta) => {
    const coincideCategoria =
      categoria === "todas" || receta.categoria === categoria;
    const coincideNombre = receta.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());
    return coincideCategoria && coincideNombre;
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "18px",
          alignItems: "center",
        }}
      >
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre..."
          style={{
            flex: "1 1 220px",
            padding: "10px 14px",
            borderRadius: "8px",
            border: "2px solid var(--border)",
            background: "var(--input-bg)",
            color: "var(--text-body)",
            fontSize: ".9rem",
            outline: "none",
          }}
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {categorias.map((cat: string) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoria(cat)}
              style={{
                padding: "6px 16px",
                borderRadius: "20px",
                border: "2px solid var(--accent)",
                background: categoria === cat ? "var(--accent)" : "transparent",
                color: categoria === cat ? "#fff" : "var(--accent)",
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p style={{ color: "var(--text-secondary)", fontSize: ".88rem", marginBottom: "16px" }}>
        Mostrando <strong>{recetasFiltradas.length}</strong> receta(s)
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {recetasFiltradas.map((receta: Receta) => (
          <RecetaCard key={receta.id} receta={receta} onSelect={setSeleccionada} />
        ))}
      </div>

      {recetasFiltradas.length === 0 && (
        <p style={{ color: "var(--text-secondary)", textAlign: "center", padding: "32px 0" }}>
          No hay recetas que coincidan con tu busqueda.
        </p>
      )}

      {seleccionada && (
        <>
          <div
            role="presentation"
            onClick={() => setSeleccionada(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "var(--overlay)",
              zIndex: 55,
            }}
          />
          <PanelDetalle
            receta={seleccionada}
            onClose={() => setSeleccionada(null)}
          />
        </>
      )}
    </div>
  );
}
