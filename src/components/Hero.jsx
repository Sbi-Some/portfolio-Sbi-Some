import styles from "../css/Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroContent}>
        <img
          src="/images/image.jpeg"
          alt="Portrait de Bienvenu Somé"
          className={styles.heroImage}
        />

        <h2>Salut, je suis</h2>
        <h1>Bienvenu Somé</h1>
        <p>Développeur logiciel |  Systèmes d’Information et Réseaux (SIR) | Laravel • PHP • Spring Boot • React • SQL | En développement vers DevSecOps | Data et IA</p>

        <div className={styles.heroButtons}>
          <a href="#projects" className={`${styles.btn} ${styles.primary}`}>
            Voir mes projets
          </a>
          <a
            href="/cv/cv.pdf"
            download
            className={`${styles.btn} ${styles.secondary}`}
          >
            Télécharger CV
          </a>
        </div>
      </div>
    </section>
  );
}