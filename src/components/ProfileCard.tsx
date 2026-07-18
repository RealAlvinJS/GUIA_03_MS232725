interface ProfileProps {
  nombre: string;
  rol: string;
  tecnologias: string[];
  avatar?: string;
  disponible?: boolean;
}

export default function ProfileCard({
  nombre,
  rol,
  tecnologias,
  avatar,
  disponible = true,
}: ProfileProps): React.JSX.Element {
  const iniciales = nombre
    .split(" ")
    .filter(Boolean)
    .map((parte: string) => parte[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const avatarUrl =
    avatar ??
    `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
        <rect width="72" height="72" fill="#003f7f"/>
        <text x="36" y="42" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="26" font-weight="700">${iniciales}</text>
      </svg>`,
    )}`;

  return (
    <article
      style={{
        border: "2px solid var(--accent)",
        borderRadius: "12px",
        padding: "20px",
        maxWidth: "300px",
        background: "var(--bg-card)",
        boxShadow: "0 2px 8px var(--shadow)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={avatarUrl}
        alt={`Avatar de ${nombre}`}
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "50%",
          border: "3px solid var(--highlight)",
          objectFit: "cover",
          display: "block",
        }}
      />

      <h3 style={{ margin: "12px 0 4px", color: "var(--text-primary)" }}>{nombre}</h3>
      <p style={{ color: "var(--text-secondary)", margin: "0 0 12px", fontSize: ".9rem" }}>
        {rol}
      </p>

      <span
        style={{
          background: disponible ? "var(--bg-success)" : "var(--bg-danger)",
          color: disponible ? "var(--success)" : "var(--danger)",
          padding: "3px 12px",
          borderRadius: "20px",
          fontSize: ".75rem",
          fontWeight: 600,
        }}
      >
        {disponible ? "Disponible" : "No disponible"}
      </span>

      <div
        style={{
          marginTop: "14px",
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
        }}
      >
        {tecnologias.map((tech: string) => (
          <span
            key={tech}
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent)",
              padding: "2px 8px",
              borderRadius: "4px",
              fontSize: ".73rem",
              fontWeight: 600,
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
