import { useState } from "react";
import styles from "../css/Contact.module.css";
import useReveal from "../hooks/useReveal";

export default function Contact() {
  const revealRef = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus("Merci de remplir tous les champs.");
      return;
    }

    const body = encodeURIComponent(
      `Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:bienvenusome4@gmail.com?subject=Contact portfolio&body=${body}`;
    setStatus("Merci ! Votre message va s'ouvrir dans votre messagerie.");
  };

  return (
    <section
      id="contact"
      ref={revealRef}
      className={`section-hidden ${styles.contact}`}
    >
      <h2>
        Vous avez un <span>projet en tête ?</span>
        <br />
        N'hésitez pas à me contacter
      </h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Votre email"
          value={form.email}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Votre message"
          rows={5}
          value={form.message}
          onChange={handleChange}
        />
        <button type="submit">Envoyer</button>
      </form>

      {status && <p className={styles.status}>{status}</p>}
    </section>
  );
}