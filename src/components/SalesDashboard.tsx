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
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        padding: "18px",
        boxShadow: "0 2px 8px rgba(0,63,127,.06)",
      }}
    >
      <p style={{ margin: "0 0 6px", color: "#5a6a7e", fontSize: ".8rem", fontWeight: 700 }}>
        {titulo}
      </p>
      <h3 style={{ margin: "0 0 4px", color: "#001f3f", fontSize: "1.45rem" }}>{valor}</h3>
      <span style={{ color: "#5a6a7e", fontSize: ".78rem" }}>{detalle}</span>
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
        <label style={{ color: "#1a2332", fontWeight: 700 }}>
          Periodo:{" "}
          <select
            value={periodo}
            onChange={(event) => setPeriodo(event.target.value)}
            style={{
              marginLeft: "8px",
              padding: "8px 12px",
              border: "2px solid #003f7f",
              borderRadius: "8px",
              color: "#003f7f",
              fontWeight: 700,
              background: "#fff",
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
            background: "#003f7f",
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
            background: "#fff",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <thead style={{ background: "#003f7f", color: "#fff" }}>
            <tr>
              <th style={{ textAlign: "left", padding: "12px" }}>Mes</th>
              <th style={{ textAlign: "left", padding: "12px" }}>Trimestre</th>
              <th style={{ textAlign: "right", padding: "12px" }}>Ventas</th>
            </tr>
          </thead>
          <tbody>
            {ventasOrdenadas.map((venta: VentaMensual) => (
              <tr key={venta.mes} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "12px", color: "#1a2332", fontWeight: 600 }}>
                  {venta.mes}
                </td>
                <td style={{ padding: "12px", color: "#5a6a7e" }}>{venta.trimestre}</td>
                <td style={{ padding: "12px", textAlign: "right", color: "#003f7f", fontWeight: 800 }}>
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
