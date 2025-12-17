import React, { useEffect, useState } from 'react';
import './index.css';
import './App.css';

/**
 * Smooth-scroll to an element by id.
 * @param {string} id - target element id
 * @returns {void}
 */
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

function ImageCarousel() {
  const images = [
    '/me.jpg',
    '/me2 (1).jpg',
    '/me3.jpg',
  ];

  const [index, setIndex] = useState(0);

  return (
    <div className="carousel">
      <img
        src={images[index]}
        alt="Me"
        className="carousel-image"
      />

      <div className="carousel-dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
export default function App() {


  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState('hero');

  // minimal projects data (was referenced earlier in the file)
  const projects = [
    { id: 1, title: 'Project One', desc: 'A small demo project.', live: '#', repo: '#' },
    { id: 2, title: 'Project Two', desc: 'Another neat app.', live: '#', repo: '#' },
  ];

  // read header height from CSS variable when available so nav sizing stays in sync with styles
  const headerHeight = (() => {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--header-height') || '';
      const n = parseInt(v, 10);
      return Number.isFinite(n) ? n : 64;
    } catch {
      return 64;
    }
  })();

  useEffect(() => {
    // compact header on small scroll
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // highlight active section
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { root: null, threshold: 0.55 }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  // replace navClass and header markup so navbar uses the requested structure
  const navClass = `navbar ${isScrolled ? 'scrolled' : ''}`;

  return (
    // add top padding so fixed header doesn't overlap content
    <div className="app-root" style={{ paddingTop: `${headerHeight}px` }}>
      <header className={navClass} style={{ height: `var(--header-height, ${headerHeight}px)` }}>
        <div className="nav-inner">
          <div className="nav-left">
            <img src="/logo.png" alt="logo" className="logo" />
            <span className="brand">My Portfolio</span>
          </div>

          <nav className="nav-right" aria-label="Main navigation">
            <button onClick={() => scrollTo('hero')} className={`nav-btn ${active === 'hero' ? 'active' : ''}`}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M3 11.5L12 4l9 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 21V12h14v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Home
            </button>

            <button onClick={() => scrollTo('about')} className={`nav-btn ${active === 'about' ? 'active' : ''}`}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6 20c0-3.3137 2.6863-6 6-6s6 2.6863 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              About
            </button>

            <button onClick={() => scrollTo('projects')} className={`nav-btn ${active === 'projects' ? 'active' : ''}`}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="3" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5" rx="1"/>
                <rect x="14" y="3" width="7" height="7" stroke="currentColor" strokeWidth="1.5" rx="1"/>
                <rect x="3" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5" rx="1"/>
                <rect x="14" y="14" width="7" height="7" stroke="currentColor" strokeWidth="1.5" rx="1"/>
              </svg>
              Projects
            </button>

            <button onClick={() => scrollTo('contact')} className={`nav-btn contact ${active === 'contact' ? 'active' : ''}`}>
              <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 8v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7 8l5 3 5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Contact
            </button>
          </nav>
        </div>
      </header>

     <section
  id="hero"
  className="section bg-hero hero-section"
  style={{
    minHeight: `calc(120vh - ${headerHeight}px)`,
    scrollMarginTop: `${headerHeight}px`
  }}
>
  <div className="container hero-container">
    <div className="hero-left">

      <h1 className="hero-title">Welcome to my portfolio</h1>
      <p className="hero-sub">
        I design and build accessible, responsive interfaces with React and Tailwind.
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => scrollTo('about')}
          className="btn-primary"
        >
          About Me
        </button>
      </div>
    </div>

    <div className="hero-right">
      <div className="claw" aria-hidden>
        <img src="/people.png" alt="people" />
      </div>
    </div>
  </div>
</section>


      <section
  id="about"
  className="section bg-about"
  style={{
    minHeight: `calc(100vh - ${headerHeight}px)`,
    scrollMarginTop: `${headerHeight}px`
  }}
>
  <div className="container about-container">

    <div className="about-text">
      <h2 style={{ color: 'var(--accent-600)' }}>About Me</h2>
       <h1 className="outlined-title">Hi! I'm Rocelle</h1>

      <p className="text-muted">
        a front-end developer focused on building performant, accessible interfaces.
      </p>

      <div className="about-details">
        <p><strong>Name:</strong> Rocelle Ann F. Hornada</p>
        <p><strong>Hobbies:</strong> Reading Manhwa, Watching Anime and Kdrama, Travelling</p>
        <p><strong>Pets:</strong> I have 16 cats</p>
        <p>I enjoy having self-time at night and bonding with my cats.</p>
      </div>
    </div>

    <div className="about-image">
  <ImageCarousel />
</div>

  </div>
</section>


      <section id="projects" className="section bg-projects" style={{ minHeight: `calc(100vh - ${headerHeight}px)`, scrollMarginTop: `${headerHeight}px` }}>
        <div className="container">
          <h2 style={{ color: 'var(--accent-600)' }}>Projects</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <article key={p.id} className="card">
                <h3 style={{ color: 'var(--accent)' }}>{p.title}</h3>
                <p className="text-muted">{p.desc}</p>
                <div className="flex gap-2 mt-3">
                  <a href={p.live} className="btn-primary" rel="noreferrer">Live</a>
                  <a href={p.repo} className="btn-ghost" rel="noreferrer">Code</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-contact" style={{ minHeight: `calc(100vh - ${headerHeight}px)`, scrollMarginTop: `${headerHeight}px` }}>
        <div className="container">
          <h2 style={{ color: 'var(--accent-600)' }}>Services</h2>
          
          <p className="text-muted">Prefer email — I'll reply fast.</p>
          <a href="mailto:you@example.com" className="btn-primary" style={{ display: 'inline-block', marginTop: '.75rem' }}>you@example.com</a>
        </div>
        <div className="contact-text">  
          <p className="text-muted">Contact</p>
          
          
          </div>
        <div className="contact-icons">
  <a href="https://facebook.com/yourusername" target="_blank" rel="noreferrer" aria-label="Facebook">
    <img src="/facebook.png" alt="" />
  </a>

  <a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer" aria-label="Instagram">
    <img src="/instagram.png" alt="" />
  </a>

  <a href="mailto:you@email.com" aria-label="Email">
    <img src="/email.png" alt="" />
  </a>

  <a href="tel:+639123456789" aria-label="Phone">
    <img src="/phone.png" alt="" />
  </a>

  <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" aria-label="GitHub">
    <img src="/github.png" alt="" />
  </a>

 
</div>
      </section>
    </div>
    
  );
  


}

