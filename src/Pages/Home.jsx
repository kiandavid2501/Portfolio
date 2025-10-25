import React from 'react'
import { Heros } from '../Componants/Heros'
import { About } from '../Componants/About'
import { Services } from '../Componants/Services'
import { Projets } from '../Componants/Projets'
import { Contact } from '../Componants/Contact'
import { Animation } from '../Componants/Animation'


export const Home = () => {
  return (
    <>
      <Heros/>
      <Animation/>
      <About/>
      <Services/>
      <Projets/>
      <Contact/>
    </>
  )
}
