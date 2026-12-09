import { useEffect, useRef, useState } from "react";
import styles from "../css/Skills.module.css";

function SkillBar({ label, value, cls }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setWidth(value); obs.disconnect(); }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div className={styles.skillBar} ref={ref}>
      <span>{label}</span>
      <div className={styles.bar}>
        <div className={`${styles.progress} ${styles[cls]}`} style={{ width: `${width}%` }}>
          {width}%
        </div>
      </div>
    </div>
  );
}

export { SkillBar };