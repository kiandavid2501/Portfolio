import React from 'react'

export const About = () => {
  return (
    <>
      {/* About */}
        <section id="about" className="about">
          <h2 className="About-title">À propos de moi</h2>
          <p className="About-text">
            Je suis un développeur passionné par la création d'expériences
            web performantes et accessibles. J'aime travailler sur des projets
            allant du front-end (React) au back-end (Node, bases de données).
          </p>
          <div className="about-zone">
            <div className="card">Code</div>
            <div className="card">Teste</div>
            <div className="card">Erreur</div>
          </div>
        </section>
    </>
  )
}
