"use client";

import { useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  enStock: boolean;
}

const productosData: Producto[] = [
  { id: 1, nombre: "Laptop Pro 15", precio: 1299, categoria: "electronica", enStock: true },
  { id: 2, nombre: "Mouse Inalambrico", precio: 35, categoria: "electronica", enStock: true },
  { id: 3, nombre: "Camiseta Basica", precio: 18, categoria: "ropa", enStock: true },
  { id: 4, nombre: "Jeans Slim", precio: 45, categoria: "ropa", enStock: false },
  { id: 5, nombre: "Silla Ergonomica", precio: 280, categoria: "muebles", enStock: true },
  { id: 6, nombre: "Escritorio Standing", precio: 450, categoria: "muebles", enStock: false },
  { id: 7, nombre: "Teclado Mecanico", precio: 95, categoria: "electronica", enStock: true },
  { id: 8, nombre: "Audifonos BT", precio: 79, categoria: "electronica", enStock: true },
];

const categorias: string[] = [
  "todas",
  ...Array.from(new Set(productosData.map((producto) => producto.categoria))),
];

export default function ProductList(): React.JSX.Element {
  const [categoriaActiva, setCategoriaActiva] = useState<string>("todas");

  const productosFiltrados: Producto[] =
    categoriaActiva === "todas"
      ? productosData
      : productosData.filter(
          (producto: Producto) => producto.categoria === categoriaActiva,
        );

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        {categorias.map((categoria: string) => (
          <button
            key={categoria}
            type="button"
            onClick={() => setCategoriaActiva(categoria)}
            style={{
              padding: "6px 18px",
              borderRadius: "20px",
              border: "2px solid var(--accent)",
              background:
                categoriaActiva === categoria ? "var(--accent)" : "transparent",
              color: categoriaActiva === categoria ? "#fff" : "var(--accent)",
              fontWeight: 600,
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {categoria}
          </button>
        ))}
      </div>

      <p style={{ color: "var(--text-secondary)", fontSize: ".88rem", marginBottom: "16px" }}>
        Mostrando <strong>{productosFiltrados.length}</strong> producto(s)
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {productosFiltrados.map((producto: Producto) => (
          <article
            key={producto.id}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "18px",
              boxShadow: "0 2px 6px var(--shadow)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "12px",
              }}
            >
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
                {producto.categoria}
              </span>
              <span
                style={{
                  fontSize: ".7rem",
                  fontWeight: 700,
                  color: producto.enStock ? "var(--success)" : "var(--danger)",
                }}
              >
                {producto.enStock ? "En stock" : "Agotado"}
              </span>
            </div>
            <h4 style={{ margin: "12px 0 6px", color: "var(--text-body)", fontSize: ".95rem" }}>
              {producto.nombre}
            </h4>
            <p style={{ color: "var(--accent)", fontWeight: 800, fontSize: "1.1rem", margin: 0 }}>
              ${producto.precio.toLocaleString()}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
