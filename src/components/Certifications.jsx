import styles from "../css/Certifications.module.css";
import { certifications } from "../data/certifications";

export default function Certifications() {
  return (
    <div className={styles.certifications}>
      <h3>Certifications</h3>
      <div className={styles.grid}>
        {certifications.map((c) => (
          <a key={c.title} href={c.link} target="_blank" rel="noreferrer" className={styles.card}>
            <img src={c.img} alt={c.title} />
            <h4>{c.title}</h4>
            <p>{c.issuer}</p>
          </a>
        ))}
      </div>
    </div>
  );
}