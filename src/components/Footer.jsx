import { FaWhatsapp, FaLinkedin, FaEnvelope } from "react-icons/fa";
import styles from "../css/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.socials}>
        <a href="https://wa.me/22666680162" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
        <a href="https://www.linkedin.com/in/bienvenu-som%C3%A9-sbi3010" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="mailto:bienvenusome4@gmail.com"><FaEnvelope /></a>
      </div>
      <p>&copy; 2026 – Bienvenu Somé</p>
    </footer>
  );
}