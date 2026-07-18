import styles from "./page.module.css";
import MovieGallery from "../components/MovieGallery";
import ProductList from "../components/ProductList";
import ProfileCard from "../components/ProfileCard";
import RecipeApp from "../components/RecipeApp";
import RegisterForm from "../components/RegisterForm";
import SalesDashboard from "../components/SalesDashboard";
import ShoppingCart from "../components/ShoppingCart";
import TaskManager from "../components/TaskManager";

interface ProfileProps {
  nombre: string;
  rol: string;
  tecnologias: string[];
  avatar?: string;
  disponible?: boolean;
}

const perfiles: ProfileProps[] = [
  {
    nombre: "Ana Garcia",
    rol: "Frontend Developer",
    tecnologias: ["React", "TypeScript", "Next.js"],
    disponible: true,
  },
  {
    nombre: "Carlos Mejia",
    rol: "Full Stack Developer",
    tecnologias: ["Node.js", "React", "PostgreSQL"],
    disponible: false,
  },
  {
    nombre: "Maria Torres",
    rol: "UI/UX Designer & Dev",
    tecnologias: ["Figma", "React", "CSS Modules"],
    disponible: true,
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <p className={styles.subtitle}>
          Ejercicios, complementarios y tareas de la Guia 3 en Next.js.
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ejercicio 1 - Tarjeta de Perfil</h2>
          <p className={styles.sectionText}>
            Componentes reutilizables con interfaces y props tipadas.
          </p>
          <div className={styles.profileGrid}>
            {perfiles.map((perfil: ProfileProps) => (
              <ProfileCard
                key={perfil.nombre}
                nombre={perfil.nombre}
                rol={perfil.rol}
                tecnologias={perfil.tecnologias}
                avatar={perfil.avatar}
                disponible={perfil.disponible}
              />
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ejercicio 2 - Lista de Productos</h2>
          <p className={styles.sectionText}>
            Filtro por categoria con useState&lt;string&gt; y .filter().
          </p>
          <ProductList />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ejercicio 3 - Formulario de Registro</h2>
          <p className={styles.sectionText}>
            Validacion en tiempo real con type de union y Record&lt;Campo, string&gt;.
          </p>
          <div className={styles.formWrap}>
            <RegisterForm />
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ejercicio 4 - Carrito de Compras</h2>
          <p className={styles.sectionText}>
            Composicion de componentes y comunicacion hijo a padre con funciones.
          </p>
          <ShoppingCart />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Complementario 1 - Galeria de Peliculas con Modal
          </h2>
          <p className={styles.sectionText}>
            Grid de peliculas, modal reutilizable tipado y cierre por boton o clic fuera.
          </p>
          <MovieGallery />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Complementario 2 - Dashboard de Estadisticas
          </h2>
          <p className={styles.sectionText}>
            JSON local, selector de periodo, tarjetas de resumen y tabla ordenable.
          </p>
          <SalesDashboard />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Tarea 1 - Aplicacion de Recetas de Cocina
          </h2>
          <p className={styles.sectionText}>
            JSON local, filtro por categoria, buscador por nombre y panel lateral.
          </p>
          <RecipeApp />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            Tarea 2 - Gestor de Tareas con Prioridades
          </h2>
          <p className={styles.sectionText}>
            Tipos de union, filtros simultaneos, selector de estado y conteos tipados.
          </p>
          <TaskManager />
        </section>
      </div>
    </main>
  );
}
