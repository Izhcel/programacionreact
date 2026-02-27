import { useNavigate } from "react-router-dom";
import styles from "./Presentacion.module.css";

function Presentacion() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Mi Presentación</h1>

        <h2 className={styles.subtitle}>
          Universidad Politécnica de Atlacomulco
        </h2>

        <p className={styles.text}>
          <strong>Carrera:</strong> Ingeniería en Sistemas Computacionales
        </p>

        <p className={styles.text}>
          <strong>Materia:</strong> Programación Web
        </p>

        <p className={styles.text}>
          <strong>Nombre:</strong> Izhcel Arzate Miranda
        </p>

        <p className={styles.text}>
          <strong>Matrícula:</strong> 2331107051
        </p>

        <button
          className={styles.button}
          onClick={() => navigate("/")}
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}

export default Presentacion;