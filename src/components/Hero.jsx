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
        <p>Développeur Web &amp; Génie Logiciel</p>

        <div className={styles.heroButtons}>
          <a href="#projects" className={`${styles.btn} ${styles.primary}`}>
            Voir mes projets
          </a>
          <a
            href="/cv/cv_bienvenu_some.pdf"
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