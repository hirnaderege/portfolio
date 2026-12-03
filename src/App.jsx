import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import PageWrapper from './PageWrapper.jsx';
import HomePage from './HomePage.jsx';
import ProjectsPage from './ProjectsPage.jsx';
import ContactPage from './ContactPage.jsx';
import VisualizerPage from './VisualizerPage.jsx';
import Footer from './Footer.jsx';

export default function App() {
  const [highlightHref, setHighlightHref] = useState(null);

  function handleHighlight(href){
    setHighlightHref(href);
    setTimeout(() => setHighlightHref(null), 3500);
  }

  function navClass(href, extra='') {
    return ({ isActive }) =>
      [extra, isActive ? 'active' : '', highlightHref === href ? 'highlight-effect' : '']
        .join(' ')
        .trim();
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<PageWrapper><HomePage onHighlight={handleHighlight} /></PageWrapper>} />
        <Route path="/projects" element={<PageWrapper><ProjectsPage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
        <Route path="/visualizer" element={<PageWrapper><VisualizerPage /></PageWrapper>} />
      </Routes>

      <div className="topnav">
        <nav>
          <NavLink to="/" end className={navClass('/')}> home </NavLink>
          <NavLink to="/projects" className={navClass('/projects')}> projects </NavLink>
          <NavLink to="/contact" className={navClass('/contact', 'nav-cta')}> contact </NavLink>
        </nav>
    </div>

    <Footer />

    <div className='news-ticker'>
      <div className='ticker-content'>
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL · 
            React · C++ · CUDA · Python · TypeScript · React Native · Node.js · Git · Java · SQL ·
      </div>
    </div>
    </>
  );
}

