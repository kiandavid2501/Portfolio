import React from 'react';
import { Linkedin, Github, Facebook, Instagram } from 'lucide-react';
import logo from "../assets/logo.jpg"; // ✅ Import correct

export const Heros = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-text">
        <h1>
          Salut, je suis <span className="text-cyan-400">David</span>
        </h1>
        <p>
          Développeur Full-Stack — je crée des interfaces réactives et <br />
          performantes. Voici quelques projets et informations me concernant. <br />
          <span>📍 Abidjan, Côte d'Ivoire</span>
        </p>

        <div className="hero-socials">
          <a href="#" className="social-link">
            <Facebook color="#2090ac" />
          </a>
          <a href="#" className="social-link">
            <Linkedin color="#2090ac"/>
          </a>
          <a href="#" className="social-link">
            <Github color="#2090ac" />
          </a>
          <a href="#" className="social-link">
            <Instagram color="#2090ac" />
          </a>
        </div>

        <div className="hero-button">
          <a href="#projects" className="button">
            Voir mes projets
          </a>
          <a href="#contact" className="button">
            Me contacter
          </a>
        </div>
      </div>

      {/* Image du héros */}
      <div className="hero-img">
        <img src={logo} alt="Portrait de David" className="hero-photo" />
      </div>
    </section>
  );
};
