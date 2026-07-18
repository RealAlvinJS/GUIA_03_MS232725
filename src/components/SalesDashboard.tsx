"use client";

import { useState } from "react";
import ventasJson from "../data/ventas.json";

type OrdenVentas = "asc" | "desc";

interface VentaMensual {
  mes: string;
  trimestre: string;
  ventas: number;
}

interface SummaryCardProps {
  titulo: string;
  valor: string;
  detalle: string;
}

const ventasData: VentaMensual[] = ventasJson;
const periodos: string[] = [
  "todos",
  ...Array.from(new Set(ventasData.map((venta: VentaMensual) => venta.trimestre))),
];

function SummaryCard({ titulo, valor, detalle }: SummaryCardProps): React.JSX.Element {
  return (
    <article
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "18px",
        boxShadow: "0 2px 8px var(--shadow)",
      }}
    >
      <p style={{ margin: "0 0 6px", color: "var(--text-secondary)", fontSize: ".8rem", fontWeight: 700 }}>
        {titulo}
      </p>
      <h3 style={{ margin: "0 0 4px", color: "var(--text-primary)", fontSize: "1.45rem" }}>{valor}</h3>
      <span style={{ color: "var(--text-secondary)", fontSize: ".78rem" }}>{detalle}</span>
    </article>
  );
}

export default function SalesDashboard(): React.JSX.Element {
  const [periodo, setPeriodo] = useState<string>("todos");
  const [orden, setOrden] = useState<OrdenVentas>("desc");

  const ventasFiltradas: VentaMensual[] =
    periodo === "todos"
      ? ventasData
      : ventasData.filter((venta: VentaMensual) => venta.trimestre === periodo);

  const ventasOrdenadas: VentaMensual[] = [...ventasFiltradas].sort(
    (a: VentaMensual, b: VentaMensual) =>
      orden === "asc" ? a.ventas - b.ventas : b.ventas - a.ventas,
  );

  const totalVentas: number = ventasFiltradas.reduce(
    (acc: number, venta: VentaMensual) => acc + venta.ventas,
    0,
  );
  const promedioVentas: number =
    ventasFiltradas.length > 0 ? totalVentas / ventasFiltradas.length : 0;
  const mejorMes: VentaMensual | undefined = ventasFiltradas.reduce<VentaMensual | undefined>(
    (mejor: VentaMensual | undefined, venta: VentaMensual) =>
      !mejor || venta.ventas > mejor.ventas ? venta : mejor,
    undefined,
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "14px",
          marginBottom: "20px",
        }}
      >
        <label style={{ color: "var(--text-body)", fontWeight: 700 }}>
          Periodo:{" "}
          <select
            value={periodo}
            onChange={(event) => setPeriodo(event.target.value)}
            style={{
              marginLeft: "8px",
              padding: "8px 12px",
              border: "2px solid var(--accent)",
              borderRadius: "8px",
              color: "var(--accent)",
              fontWeight: 700,
              background: "var(--input-bg)",
            }}
          >
            {periodos.map((item: string) => (
              <option key={item} value={item}>
                {item === "todos" ? "Todos" : item}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => setOrden((actual: OrdenVentas) => (actual === "asc" ? "desc" : "asc"))}
          style={{
            padding: "9px 16px",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Orden: {orden === "asc" ? "Ascendente" : "Descendente"}
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "14px",
          marginBottom: "20px",
        }}
      >
        <SummaryCard
          titulo="Total de ventas"
          valor={`$${totalVentas.toLocaleString()}`}
          detalle={`${ventasFiltradas.length} mes(es) incluidos`}
        />
        <SummaryCard
          titulo="Promedio mensual"
          valor={`$${Math.round(promedioVentas).toLocaleString()}`}
          detalle="Calculado con reduce"
        />
        <SummaryCard
          titulo="Mejor mes"
          valor={mejorMes?.mes ?? "Sin datos"}
          detalle={mejorMes ? `$${mejorMes.ventas.toLocaleString()}` : "No disponible"}
        />
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "var(--bg-card)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <thead style={{ background: "var(--table-header-bg)", color: "var(--table-header-text)" }}>
            <tr>
              <th style={{ textAlign: "left", padding: "12px" }}>Mes</th>
              <th style={{ textAlign: "left", padding: "12px" }}>Trimestre</th>
              <th style={{ textAlign: "right", padding: "12px" }}>Ventas</th>
            </tr>
          </thead>
          <tbody>
            {ventasOrdenadas.map((venta: VentaMensual) => (
              <tr key={venta.mes} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "12px", color: "var(--text-body)", fontWeight: 600 }}>
                  {venta.mes}
                </td>
                <td style={{ padding: "12px", color: "var(--text-secondary)" }}>{venta.trimestre}</td>
                <td style={{ padding: "12px", textAlign: "right", color: "var(--accent)", fontWeight: 800 }}>
                  ${venta.ventas.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
