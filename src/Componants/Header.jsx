import React from 'react'
import { Bug } from 'lucide-react';

export const Header = () => {
  return (
    <header className="nav">
        <div className="nav-block">
          <a href="" className="nav-logo"><span>Dav</span>id K.</a>
          <nav className="menu">
            <a href="#hero" className="nav-link">
              Accuiel
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#skills" className="nav-link">
              skills
            </a>
            <a href="#projects" className="nav-link">
              Projets
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
          <Bug />
        </div>
      </header>
  )
}
