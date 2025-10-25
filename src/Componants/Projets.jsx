import React from 'react'
import site from "../assets/site.png"; // ✅ Import correct

const projects = [
  {
    id: 1,
    title: " Realisation de mon Portifilio personnel",
    description: "Ce site a ete creer avec reat.js et css ",
    tags: ["React", "CSS"],
    link: "#",
    img: site,
  },
];

export const Projets = () => {
  return (
    <>
        {/* Projects */}
        <section id="projects" className="projets">
          <h2 className="projects-title">Projets</h2>
          <div className="project-grid">
            {projects.map((p) => (
              <article
                key={p.id}
                className=""
              >
                <div className="project-card">
                  <img src={p.img} />
                </div>
                <h3 className="">{p.title}</h3>
                <p className="">{p.description}</p>
                <div className="">
                  <div className="">
                    {p.tags.map((t, i) => (
                      <span
                        key={i}
                        className=""
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={p.link} className="">
                    Détails →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
    </>
  )
}
