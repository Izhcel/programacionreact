import { useNavigate } from "react-router-dom";
import styles from "./Card.module.css";

function Card({ title, description, }) {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      
      <button
        className={styles.button}
        onClick={() => navigate("/presentacion")}
      >
        Ver más
      </button>
    </div>
  );
}

export default Card;