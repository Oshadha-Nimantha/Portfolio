import React, { useState, useEffect } from 'react';
import './index.css';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Recommendations from './components/Recommendations';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import ParticleField from './components/ParticleField';
import ScrollProgress from './components/ScrollProgress';
import MigProject from './components/MigProject';

function App() {
  const [showMenu, setShowMenu] = useState(false);
  const [blurHeader, setBlurHeader] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [route, setRoute] = useState(() =>
    window.location.hash === '#project/mig' ? 'mig' : 'home'
  );

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash === '#project/mig' ? 'mig' : 'home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const goHome = (targetHash = '#projects') => {
    window.location.hash = targetHash;
    setRoute('home');
    setTimeout(() => {
      const el = document.querySelector(targetHash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  useEffect(() => {
    const handleScroll = () => {
      setBlurHeader(window.scrollY >= 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setShowMenu(false);

  if (route === 'mig') {
    return (
      <>
        <ParticleField />
        <ScrollProgress />
        <Cursor />
        <MigProject onBack={goHome} theme={theme} toggleTheme={toggleTheme} />
      </>
    );
  }

  return (
    <>
      <ParticleField />
      <ScrollProgress />
      <Cursor />
      <header className={`header ${blurHeader ? 'blur-header' : ''}`} id="header">
        <nav className="nav container">
          <a href="#" className="nav__logo" style={{ display: 'flex', alignItems: 'flex-end', fontFamily: 'var(--second-font)', fontWeight: '900', fontSize: '1.8rem', letterSpacing: '1px' }}>
            ON<span style={{ display: 'inline-block', width: '12px', height: '12px', backgroundColor: 'var(--first-color)', marginLeft: '4px', marginBottom: '6px' }}></span>
          </a>

          <div className={`nav__menu ${showMenu ? 'show-menu' : ''}`} id="nav-menu">
            <ul className="nav__list">
              <li><a href="#home" className="nav__link active-link" onClick={closeMenu}>Home</a></li>
              <li><a href="#about" className="nav__link" onClick={closeMenu}>About</a></li>
              <li><a href="#experience" className="nav__link" onClick={closeMenu}>Experience</a></li>
              <li><a href="#projects" className="nav__link" onClick={closeMenu}>Projects</a></li>
              <li><a href="#awards" className="nav__link" onClick={closeMenu}>Awards</a></li>
              <li><a href="#recommendations" className="nav__link" onClick={closeMenu}>Reviews</a></li>
              <li><a href="#contact" className="nav__contact" onClick={closeMenu}>Contact me</a></li>
            </ul>
            <div className="nav__close" id="nav-close" onClick={closeMenu}>
              <i className="ri-close-large-line"></i>
            </div>
          </div>

          <div className="nav__actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              <i className={theme === 'dark' ? 'ri-sun-line' : 'ri-moon-line'}></i>
            </button>
            <div className="nav__toggle" id="nav-toggle" onClick={() => setShowMenu(true)}>
              <i className="ri-menu-line"></i>
            </div>
          </div>
        </nav>
      </header>

      <main className="main">
        <Hero />
        <ScrollReveal><About /></ScrollReveal>
        <ScrollReveal><Experience /></ScrollReveal>
        <ScrollReveal><Projects /></ScrollReveal>
        <ScrollReveal><Certificates /></ScrollReveal>
        <ScrollReveal><Recommendations /></ScrollReveal>
        <ScrollReveal><Contact /></ScrollReveal>
      </main>

      <Footer />
    </>
  );
}

export default App;
