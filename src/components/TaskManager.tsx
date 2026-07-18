"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

type Prioridad = "alta" | "media" | "baja";
type Estado = "pendiente" | "en-progreso" | "completada";

interface Tarea {
  id: number;
  nombre: string;
  descripcion: string;
  prioridad: Prioridad;
  estado: Estado;
  fechaLimite: string;
}

interface FormTarea {
  nombre: string;
  descripcion: string;
  prioridad: Prioridad;
  fechaLimite: string;
}

const prioridades: Prioridad[] = ["alta", "media", "baja"];
const estados: Estado[] = ["pendiente", "en-progreso", "completada"];

const tareasIniciales: Tarea[] = [
  {
    id: 1,
    nombre: "Preparar informe DPS",
    descripcion: "Completar la documentacion de la guia 3.",
    prioridad: "alta",
    estado: "en-progreso",
    fechaLimite: "2026-07-20",
  },
  {
    id: 2,
    nombre: "Revisar pull requests",
    descripcion: "Validar cambios del equipo en GitHub.",
    prioridad: "media",
    estado: "pendiente",
    fechaLimite: "2026-07-22",
  },
  {
    id: 3,
    nombre: "Actualizar README",
    descripcion: "Agregar instrucciones de instalacion y uso.",
    prioridad: "baja",
    estado: "completada",
    fechaLimite: "2026-07-18",
  },
];

const formInicial: FormTarea = {
  nombre: "",
  descripcion: "",
  prioridad: "media",
  fechaLimite: "",
};

function colorPrioridad(prioridad: Prioridad): string {
  if (prioridad === "alta") return "var(--danger)";
  if (prioridad === "media") return "var(--warning)";
  return "var(--success)";
}

function etiquetaEstado(estado: Estado): string {
  if (estado === "en-progreso") return "En progreso";
  if (estado === "completada") return "Completada";
  return "Pendiente";
}

export default function TaskManager(): React.JSX.Element {
  const [tareas, setTareas] = useState<Tarea[]>(tareasIniciales);
  const [form, setForm] = useState<FormTarea>(formInicial);
  const [filtroEstado, setFiltroEstado] = useState<string>("todos");
  const [filtroPrioridad, setFiltroPrioridad] = useState<string>("todas");
  const [siguienteId, setSiguienteId] = useState<number>(4);

  const tareasFiltradas: Tarea[] = tareas.filter((tarea: Tarea) => {
    const coincideEstado =
      filtroEstado === "todos" || tarea.estado === filtroEstado;
    const coincidePrioridad =
      filtroPrioridad === "todas" || tarea.prioridad === filtroPrioridad;
    return coincideEstado && coincidePrioridad;
  });

  const conteoPendiente = tareas.filter(
    (tarea: Tarea) => tarea.estado === "pendiente",
  ).length;
  const conteoEnProgreso = tareas.filter(
    (tarea: Tarea) => tarea.estado === "en-progreso",
  ).length;
  const conteoCompletada = tareas.filter(
    (tarea: Tarea) => tarea.estado === "completada",
  ).length;

  const handleChange = (
    campo: keyof FormTarea,
    valor: string,
  ): void => {
    setForm((prev: FormTarea) => ({ ...prev, [campo]: valor }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!form.nombre.trim() || !form.descripcion.trim() || !form.fechaLimite) {
      return;
    }

    const nuevaTarea: Tarea = {
      id: siguienteId,
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      prioridad: form.prioridad,
      estado: "pendiente",
      fechaLimite: form.fechaLimite,
    };

    setTareas((prev: Tarea[]) => [...prev, nuevaTarea]);
    setSiguienteId((prev: number) => prev + 1);
    setForm(formInicial);
  };

  const cambiarEstado = (id: number, estado: Estado): void => {
    setTareas((prev: Tarea[]) =>
      prev.map((tarea: Tarea) =>
        tarea.id === id ? { ...tarea, estado } : tarea,
      ),
    );
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {[
          { label: "Pendientes", valor: conteoPendiente, color: "var(--warning)" },
          { label: "En progreso", valor: conteoEnProgreso, color: "var(--accent)" },
          { label: "Completadas", valor: conteoCompletada, color: "var(--success)" },
        ].map((item) => (
          <article
            key={item.label}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "14px",
              boxShadow: "0 2px 6px var(--shadow)",
            }}
          >
            <p style={{ margin: "0 0 4px", color: "var(--text-secondary)", fontSize: ".78rem", fontWeight: 700 }}>
              {item.label}
            </p>
            <strong style={{ color: item.color, fontSize: "1.4rem" }}>{item.valor}</strong>
          </article>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "20px",
          marginBottom: "20px",
          display: "grid",
          gap: "12px",
        }}
      >
        <h3 style={{ margin: 0, color: "var(--text-primary)" }}>Agregar tarea</h3>

        <input
          type="text"
          value={form.nombre}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleChange("nombre", e.target.value)
          }
          placeholder="Nombre de la tarea"
          style={{
            padding: "10px 12px",
            borderRadius: "8px",
            border: "2px solid var(--border)",
            background: "var(--input-bg)",
            color: "var(--text-body)",
            fontSize: ".9rem",
          }}
        />

        <textarea
          value={form.descripcion}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
            handleChange("descripcion", e.target.value)
          }
          placeholder="Descripcion"
          rows={3}
          style={{
            padding: "10px 12px",
            borderRadius: "8px",
            border: "2px solid var(--border)",
            background: "var(--input-bg)",
            color: "var(--text-body)",
            fontSize: ".9rem",
            resize: "vertical",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "12px",
          }}
        >
          <label style={{ display: "grid", gap: "6px", fontSize: ".85rem", color: "var(--text-body)", fontWeight: 600 }}>
            Prioridad
            <select
              value={form.prioridad}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                handleChange("prioridad", e.target.value as Prioridad)
              }
              style={{
                padding: "10px 12px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
                background: "var(--input-bg)",
                color: "var(--text-body)",
                textTransform: "capitalize",
              }}
            >
              {prioridades.map((prioridad: Prioridad) => (
                <option key={prioridad} value={prioridad}>
                  {prioridad}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "grid", gap: "6px", fontSize: ".85rem", color: "var(--text-body)", fontWeight: 600 }}>
            Fecha limite
            <input
              type="date"
              value={form.fechaLimite}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                handleChange("fechaLimite", e.target.value)
              }
              style={{
                padding: "10px 12px",
                borderRadius: "8px",
                border: "2px solid var(--border)",
                background: "var(--input-bg)",
                color: "var(--text-body)",
              }}
            />
          </label>
        </div>

        <button
          type="submit"
          style={{
            padding: "11px 16px",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Agregar tarea
        </button>
      </form>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "16px",
        }}
      >
        <label style={{ fontWeight: 700, color: "var(--text-body)", fontSize: ".88rem" }}>
          Estado:{" "}
          <select
            value={filtroEstado}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setFiltroEstado(e.target.value)
            }
            style={{
              marginLeft: "6px",
              padding: "8px 10px",
              borderRadius: "8px",
              border: "2px solid var(--accent)",
              color: "var(--accent)",
              background: "var(--input-bg)",
              fontWeight: 700,
            }}
          >
            <option value="todos">Todos</option>
            {estados.map((estado: Estado) => (
              <option key={estado} value={estado}>
                {etiquetaEstado(estado)}
              </option>
            ))}
          </select>
        </label>

        <label style={{ fontWeight: 700, color: "var(--text-body)", fontSize: ".88rem" }}>
          Prioridad:{" "}
          <select
            value={filtroPrioridad}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setFiltroPrioridad(e.target.value)
            }
            style={{
              marginLeft: "6px",
              padding: "8px 10px",
              borderRadius: "8px",
              border: "2px solid var(--accent)",
              color: "var(--accent)",
              background: "var(--input-bg)",
              fontWeight: 700,
              textTransform: "capitalize",
            }}
          >
            <option value="todas">Todas</option>
            {prioridades.map((prioridad: Prioridad) => (
              <option key={prioridad} value={prioridad}>
                {prioridad}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p style={{ color: "var(--text-secondary)", fontSize: ".88rem", marginBottom: "14px" }}>
        Mostrando <strong>{tareasFiltradas.length}</strong> tarea(s)
      </p>

      <div style={{ display: "grid", gap: "12px" }}>
        {tareasFiltradas.map((tarea: Tarea) => (
          <article
            key={tarea.id}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "16px",
              boxShadow: "0 2px 6px var(--shadow)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "10px",
                marginBottom: "8px",
              }}
            >
              <h4 style={{ margin: 0, color: "var(--text-primary)" }}>{tarea.nombre}</h4>
              <span
                style={{
                  color: colorPrioridad(tarea.prioridad),
                  background: "var(--bg-muted)",
                  border: `1px solid ${colorPrioridad(tarea.prioridad)}`,
                  borderRadius: "20px",
                  padding: "2px 10px",
                  fontSize: ".75rem",
                  fontWeight: 700,
                  textTransform: "capitalize",
                }}
              >
                {tarea.prioridad}
              </span>
            </div>

            <p style={{ margin: "0 0 10px", color: "var(--text-secondary)", fontSize: ".9rem" }}>
              {tarea.descripcion}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ color: "var(--text-body)", fontSize: ".85rem", fontWeight: 600 }}>
                Limite: {tarea.fechaLimite}
              </span>

              <label style={{ fontSize: ".85rem", color: "var(--text-body)", fontWeight: 600 }}>
                Estado:{" "}
                <select
                  value={tarea.estado}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    cambiarEstado(tarea.id, e.target.value as Estado)
                  }
                  style={{
                    marginLeft: "6px",
                    padding: "6px 10px",
                    borderRadius: "8px",
                    border: "2px solid var(--border)",
                    background: "var(--input-bg)",
                    color: "var(--text-body)",
                  }}
                >
                  {estados.map((estado: Estado) => (
                    <option key={estado} value={estado}>
                      {etiquetaEstado(estado)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </article>
        ))}

        {tareasFiltradas.length === 0 && (
          <p style={{ color: "var(--text-secondary)", textAlign: "center", padding: "24px 0" }}>
            No hay tareas con esos filtros.
          </p>
        )}
      </div>
    </div>
  );
}
