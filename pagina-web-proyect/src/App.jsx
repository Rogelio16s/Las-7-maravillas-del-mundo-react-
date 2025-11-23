import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import { Home, About, Contact } from './Paginas';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
        <footer className="footer">
          <p>© 2025 Mi Sitio React</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}
export default App;
