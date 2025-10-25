import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Header } from './Componants/Header';
import { Home } from './Pages/Home';
import { PageError } from './Pages/PageError';

import './index.css';

export const App = () => {
  return (
    <Router>
        <Header />

        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='*' element={<PageError />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer>
          © {new Date().getFullYear()} David K. — Portfolio créé avec React + css.
        </footer>
      </Router>
  );
};

