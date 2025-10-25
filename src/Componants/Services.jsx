import React from 'react';
import { Code2, Languages, Briefcase } from 'lucide-react';

export const Services = () => {
  return (
    <section className="services" id="skills">
      <h2 className="services-title">Mes Compétences</h2>

      <div className="services-grid">
        {/* === Carte 1 === */}
        <div className="service-card">
          <Code2 className="service-icon" />
          <h3>Développement</h3>
          <ul>
            <li>JavaScript, React, Vite</li>
            <li>Python, Django</li>
            <li>HTML, CSS</li>
            <li>Flutter</li>
          </ul>
        </div>

        {/* === Carte 2 === */}
        <div className="service-card">
          <Languages className="service-icon" />
          <h3>Langues</h3>
          <p>Français (natif), Anglais (intermédiaire)</p>
        </div>

        {/* === Carte 3 === */}
        <div className="service-card">
          <Briefcase className="service-icon" />
          <h3>Disponibilité</h3>
          <p>Consulting • Freelance • Stage</p>
        </div>
      </div>
    </section>
  );
};
