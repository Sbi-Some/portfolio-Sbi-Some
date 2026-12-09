import styles from "../css/Projects.module.css";
import useReveal from "../hooks/useReveal";
import { projects } from "../data/projects";

export default function Projects() {
  const revealRef = useReveal();

  return (
    <section id="projects" ref={revealRef} className={`section-hidden ${styles.section}`}>
      <h2>Projets</h2>
      <div className={styles.container}>
        {projects.map((p) => (
          <article key={p.title} className={styles.card}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            
            {/* Affichage des technologies */}
            <div className={styles.tags}>
              {p.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>

            <a href={p.link} target="_blank" rel="noreferrer" className={styles.link}>
              Voir le projet
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}