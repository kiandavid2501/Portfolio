import React from 'react'

export const PageError = () => {
  return (
    <div className='error-bloc'>
        <h1 className='error-title'>404</h1>
        <p className='error-text'>Oups ! Cette page n'esiste pas </p>
        <a href="/" className='error-link'>Retour a l'accuiel</a>
    </div>
  )
}
