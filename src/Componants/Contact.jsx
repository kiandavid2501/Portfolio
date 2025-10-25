import React, { useRef, useState } from 'react';
import emailjs from "@emailjs/browser";

export const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm("service_fn2nyni", "template_fnibqsg", form.current, {
        publicKey: "WhP9vzLCWpvqNgLRB",
      })
      .then(
        () => {
          alert("✅ Message envoyé avec succès !");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          alert("❌ Erreur lors de l’envoi : " + error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">Me Contacter</h2>
      <form className="contact-form" ref={form} onSubmit={sendEmail}>
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Votre email"
          required
        />
        <textarea
          name="message"
          placeholder="Votre message"
          rows="6"
          required
        />
        <button type="submit" className="button" disabled={loading}>
          {loading ? "Envoi en cours..." : "Envoyer"}
        </button>
      </form>
    </section>
  );
};
