import styles from "../css/About.module.css";
import Certifications from "./Certifications";
import useReveal from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" ref={ref} className={`section-hidden ${styles.section}`}>
      <div className={styles.aboutContainer}>
        <div className={styles.aboutText}>
          <h2>À propos de <span>moi</span></h2>
          Développeur Full-Stack et technicien en systèmes d'information (Bac+3), 
            avec 3 ans d'expérience pratique en environnement sécurisé (Défense) et 
            chez Orange Burkina Faso. Je conçois des applications web modernes et 
            sécurisées (Laravel, React, Spring Boot) et déploie des infrastructures 
            fiables (Docker, CI/CD). Rigoureux, discret et orienté résultats.
        </div>
        <div className={styles.aboutImage}>
          <img src="/images/image1.jpeg" alt="Bienvenu Somé" />
        </div>
      </div>
      <Certifications />
    </section>
  );
}