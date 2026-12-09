import { useEffect, useRef, useState } from "react";
import styles from "../css/Skills.module.css";
import useReveal from "../hooks/useReveal";
import { hardSkills, softSkills } from "../data/skills";

function SkillBar({ label, value, cls }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(value);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div className={styles.skillBar} ref={ref}>
      <span>{label}</span>
      <div className={styles.bar}>
        <div
          className={`${styles.progress} ${styles[cls]}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section
      id="skills"
      ref={revealRef}
      className={`section-hidden ${styles.section}`}
    >
      <h2>Compétences</h2>

      <div className={styles.skillsCards}>
        <div className={styles.skillsCard}>
          <h3>Hard Skills</h3>
          {hardSkills.map((s) => (
            <SkillBar key={s.label} {...s} />
          ))}
        </div>

        <div className={styles.skillsCard}>
          <h3>Soft Skills</h3>
          {softSkills.map((s) => (
            <SkillBar key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}