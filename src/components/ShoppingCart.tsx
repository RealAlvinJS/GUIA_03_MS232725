"use client";

import { useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  icono: string;
}

interface ItemCarrito extends Producto {
  cantidad: number;
}

interface ProductItemProps {
  producto: Producto;
  onAgregar: (producto: Producto) => void;
}

interface CartSummaryProps {
  carrito: ItemCarrito[];
  onEliminar: (id: number) => void;
  onLimpiar: () => void;
}

const catalogo: Producto[] = [
  { id: 1, nombre: "Laptop Pro", precio: 1299, icono: "LP" },
  { id: 2, nombre: "Mouse Gamer", precio: 55, icono: "MG" },
  { id: 3, nombre: "Teclado Mecanico", precio: 95, icono: "TM" },
  { id: 4, nombre: "Monitor 4K", precio: 480, icono: "4K" },
  { id: 5, nombre: "Auriculares BT", precio: 79, icono: "BT" },
  { id: 6, nombre: "Webcam HD", precio: 65, icono: "HD" },
];

function ProductItem({ producto, onAgregar }: ProductItemProps): React.JSX.Element {
  return (
    <article
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "16px",
        textAlign: "center",
        boxShadow: "0 2px 6px var(--shadow)",
      }}
    >
      <div
        style={{
          display: "grid",
          placeItems: "center",
          width: "54px",
          height: "54px",
          margin: "0 auto 10px",
          borderRadius: "16px",
          background: "var(--accent-soft)",
          color: "var(--accent)",
          fontWeight: 800,
        }}
      >
        {producto.icono}
      </div>
      <h4 style={{ margin: "0 0 6px", color: "var(--text-primary)", fontSize: ".9rem" }}>
        {producto.nombre}
      </h4>
      <p style={{ color: "var(--accent)", fontWeight: 800, margin: "0 0 12px" }}>
        ${producto.precio.toLocaleString()}
      </p>
      <button
        type="button"
        onClick={() => onAgregar(producto)}
        style={{
          width: "100%",
          padding: "7px",
          background: "var(--accent)",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: 600,
          fontSize: ".85rem",
        }}
      >
        Agregar
      </button>
    </article>
  );
}

function CartSummary({
  carrito,
  onEliminar,
  onLimpiar,
}: CartSummaryProps): React.JSX.Element {
  const total: number = carrito.reduce(
    (acc: number, item: ItemCarrito) => acc + item.precio * item.cantidad,
    0,
  );
  const totalItems: number = carrito.reduce(
    (acc: number, item: ItemCarrito) => acc + item.cantidad,
    0,
  );

  if (carrito.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "32px", color: "var(--text-secondary)" }}>
        <p>El carrito esta vacio</p>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h3 style={{ margin: 0, color: "var(--text-primary)" }}>Tu carrito ({totalItems})</h3>
        <button
          type="button"
          onClick={onLimpiar}
          style={{
            padding: "4px 14px",
            background: "var(--bg-danger)",
            color: "var(--danger)",
            border: "1px solid var(--danger)",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: ".8rem",
            fontWeight: 600,
          }}
        >
          Vaciar
        </button>
      </div>

      {carrito.map((item: ItemCarrito) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px 0",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span
            style={{
              display: "grid",
              placeItems: "center",
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "var(--accent-soft)",
              color: "var(--accent)",
              fontSize: ".75rem",
              fontWeight: 800,
            }}
          >
            {item.icono}
          </span>
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontWeight: 600, fontSize: ".88rem", color: "var(--text-body)" }}>
              {item.nombre}
            </p>
            <p style={{ margin: 0, fontSize: ".78rem", color: "var(--text-secondary)" }}>
              ${item.precio} x {item.cantidad} ={" "}
              <strong>${(item.precio * item.cantidad).toLocaleString()}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEliminar(item.id)}
            aria-label={`Eliminar ${item.nombre}`}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--danger)",
              fontSize: "1.1rem",
            }}
          >
            x
          </button>
        </div>
      ))}

      <div
        style={{
          marginTop: "16px",
          padding: "14px",
          background: "var(--accent-soft)",
          borderRadius: "8px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>Total:</span>
          <span style={{ fontWeight: 800, fontSize: "1.15rem", color: "var(--accent)" }}>
            ${total.toLocaleString()}
          </span>
        </div>
        <button
          type="button"
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "10px",
            background: "var(--success-strong)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontWeight: 700,
            cursor: "pointer",
            fontSize: ".95rem",
          }}
        >
          Proceder al pago
        </button>
      </div>
    </div>
  );
}

export default function ShoppingCart(): React.JSX.Element {
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);

  const agregarAlCarrito = (producto: Producto): void => {
    setCarrito((prev: ItemCarrito[]) => {
      const existe = prev.find((item: ItemCarrito) => item.id === producto.id);

      if (existe) {
        return prev.map((item: ItemCarrito) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        );
      }

      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = (id: number): void => {
    setCarrito((prev: ItemCarrito[]) =>
      prev.filter((item: ItemCarrito) => item.id !== id),
    );
  };

  const limpiarCarrito = (): void => setCarrito([]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "28px",
        alignItems: "start",
      }}
    >
      <div>
        <h3 style={{ color: "var(--text-primary)", marginBottom: "16px" }}>Catalogo</h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "14px",
          }}
        >
          {catalogo.map((producto: Producto) => (
            <ProductItem
              key={producto.id}
              producto={producto}
              onAgregar={agregarAlCarrito}
            />
          ))}
        </div>
      </div>

      <aside
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 2px 10px var(--shadow)",
        }}
      >
        <CartSummary
          carrito={carrito}
          onEliminar={eliminarDelCarrito}
          onLimpiar={limpiarCarrito}
        />
      </aside>
    </div>
  );
}
