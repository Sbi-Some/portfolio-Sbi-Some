import { useState } from "react";
import styles from "../css/Navbar.module.css";

const links = [
  { href: "#home", label: "Accueil" },
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projects", label: "Projets" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <h1 className={styles.logo}>SBI</h1>
        <ul className={`${styles.navLinks} ${open ? styles.active : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className={styles.burger} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </div>
      </nav>
    </header>
  );
}