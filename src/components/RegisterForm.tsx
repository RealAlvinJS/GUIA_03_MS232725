"use client";

import { useState } from "react";
import type { CSSProperties, ChangeEvent } from "react";

type Campo = "nombre" | "email" | "password" | "confirmar";
type FormData = Record<Campo, string>;
type FormErrors = Record<Campo, string>;

const initialData: FormData = {
  nombre: "",
  email: "",
  password: "",
  confirmar: "",
};

const initialErrors: FormErrors = {
  nombre: "",
  email: "",
  password: "",
  confirmar: "",
};

function validarCampo(campo: Campo, valor: string, formData: FormData): string {
  switch (campo) {
    case "nombre":
      if (!valor.trim()) return "El nombre es obligatorio";
      if (valor.trim().length < 3) return "El nombre debe tener al menos 3 caracteres";
      return "";
    case "email":
      if (!valor.trim()) return "El email es obligatorio";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return "Ingresa un email valido";
      return "";
    case "password":
      if (!valor) return "La contrasena es obligatoria";
      if (valor.length < 8) return "Minimo 8 caracteres";
      if (!/[A-Z]/.test(valor)) return "Debe incluir al menos una mayuscula";
      if (!/[0-9]/.test(valor)) return "Debe incluir al menos un numero";
      return "";
    case "confirmar":
      if (!valor) return "Confirma tu contrasena";
      if (valor !== formData.password) return "Las contrasenas no coinciden";
      return "";
    default:
      return "";
  }
}

export default function RegisterForm(): React.JSX.Element {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errores, setErrores] = useState<FormErrors>(initialErrors);
  const [exito, setExito] = useState<boolean>(false);

  const handleChange = (campo: Campo, valor: string): void => {
    const nuevoFormData: FormData = { ...formData, [campo]: valor };
    setFormData(nuevoFormData);
    setExito(false);
    setErrores((prev: FormErrors) => ({
      ...prev,
      [campo]: validarCampo(campo, valor, nuevoFormData),
    }));
  };

  const handleSubmit = (): void => {
    const nuevosErrores: FormErrors = {
      nombre: validarCampo("nombre", formData.nombre, formData),
      email: validarCampo("email", formData.email, formData),
      password: validarCampo("password", formData.password, formData),
      confirmar: validarCampo("confirmar", formData.confirmar, formData),
    };

    setErrores(nuevosErrores);
    setExito(Object.values(nuevosErrores).every((error) => error === ""));
  };

  const resetForm = (): void => {
    setFormData(initialData);
    setErrores(initialErrors);
    setExito(false);
  };

  const inputStyle = (campo: Campo): CSSProperties => ({
    width: "100%",
    padding: "10px 14px",
    borderRadius: "8px",
    border: `2px solid ${
      errores[campo]
        ? "var(--danger)"
        : formData[campo]
          ? "var(--success-strong)"
          : "var(--border)"
    }`,
    background: "var(--input-bg)",
    color: "var(--text-body)",
    fontSize: "0.9rem",
    outline: "none",
    boxSizing: "border-box",
    marginTop: "6px",
    transition: "border-color .2s",
  });

  if (exito) {
    return (
      <div
        style={{
          background: "var(--bg-success)",
          border: "2px solid var(--success-strong)",
          borderRadius: "12px",
          padding: "32px",
          textAlign: "center",
          maxWidth: "460px",
        }}
      >
        <h3 style={{ color: "var(--success)", margin: "0 0 8px" }}>Registro exitoso</h3>
        <p style={{ color: "var(--text-secondary)" }}>
          Bienvenido/a, <strong>{formData.nombre}</strong>
        </p>
        <button
          type="button"
          onClick={resetForm}
          style={{
            marginTop: "16px",
            padding: "8px 24px",
            background: "var(--accent)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Nuevo registro
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "32px",
        width: "100%",
        maxWidth: "460px",
        boxShadow: "0 2px 12px var(--shadow)",
      }}
    >
      <h3 style={{ color: "var(--text-primary)", marginBottom: "24px" }}>Crear cuenta</h3>

      {(["nombre", "email", "password", "confirmar"] as Campo[]).map((campo) => (
        <div key={campo} style={{ marginBottom: campo === "confirmar" ? "24px" : "18px" }}>
          <label style={{ fontWeight: 600, color: "var(--text-body)", fontSize: ".9rem" }}>
            {campo === "nombre"
              ? "Nombre completo"
              : campo === "email"
                ? "Email"
                : campo === "password"
                  ? "Contrasena"
                  : "Confirmar contrasena"}
          </label>
          <input
            type={campo === "password" || campo === "confirmar" ? "password" : campo}
            value={formData[campo]}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChange(campo, e.target.value)
            }
            placeholder={
              campo === "nombre"
                ? "Ana Garcia"
                : campo === "email"
                  ? "ana@email.com"
                  : campo === "password"
                    ? "Minimo 8 caracteres"
                    : "Repite tu contrasena"
            }
            style={inputStyle(campo)}
          />
          {errores[campo] && (
            <p style={{ color: "var(--danger)", fontSize: ".78rem", margin: "4px 0 0" }}>
              {errores[campo]}
            </p>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={handleSubmit}
        style={{
          width: "100%",
          padding: "12px",
          background: "var(--accent)",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Registrarse
      </button>
    </div>
  );
}
