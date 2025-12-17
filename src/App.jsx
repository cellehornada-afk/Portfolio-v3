import emailjs from '@emailjs/browser';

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

  const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: '',
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({ ...prev, [name]: value }));
};

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .send(
      'service_ezr3c9r',
      'template_95qk34f',
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      },
      'sfdU8_YpEsWd-yEyN'
    )
    .then(() => {
      alert('Message sent!');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((error) => {
      console.error(error);
      alert('Failed to send message.');
    });
};


  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState('hero');

  // minimal projects data (was referenced earlier in the file)
  const projects = [
  {
    id: 1,
    title: 'Project One',
    desc: 'A small demo project.',
    live: 'https://your-project-1-link.com',
  },
  {
    id: 2,
    title: 'Project Two',
    desc: 'Another neat app.',
    live: 'https://your-project-2-link.com',
  },
  {
    id: 3,
    title: 'Project Three',
    desc: 'A featured UI-focused project.',
    live: 'https://your-project-3-link.com',
  },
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

   {/* <div className="hero-right">
      <div className="claw" aria-hidden>
        <img src="/people.png" alt="people" />
      </div>
    </div>*/}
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
        <div className="container max-w-7xl">
  <h2 style={{ color: 'var(--accent-600)' }}>Projects</h2>

  <div className="grid grid-cols-3 gap-8 mt-6">
    {projects.map((p) => (
      <article
        key={p.id}
        className="card flex flex-col justify-between h-full"
      >
        <h3 style={{ color: 'var(--accent)' }}>{p.title}</h3>
        <p className="text-muted">{p.desc}</p>

        <div className="mt-6">
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-block"
          >
            View
          </a>
        </div>
      </article>
    ))}
  </div>
</div>
      </section>

<div className="contact-layout"></div>
     
      <section
  id="contact"
  className="section bg-contact"
  style={{
    minHeight: `calc(100vh - ${headerHeight}px)`,
    scrollMarginTop: `${headerHeight}px`
  }}
>
  <div className="container">
    <h2 style={{ color: 'var(--accent-600)' }}>Contact</h2>

    <div className="contact-layout">
      {/* LEFT: FORM */}
      <form className="contact-form" onSubmit={sendEmail}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>

      {/* RIGHT: TEXT */}
      <div className="contact-side-text">
        <h3>Let’s work together</h3>
        <p>
          Have a project in mind or just want to say hello?
          Fill out the form and I’ll get back to you as soon as possible.
        </p>
      </div>
    </div>

    <div className="contact-icons">
      <a href="https://facebook.com/rocelleann.hornada.9" target="_blank" rel="noreferrer" aria-label="Facebook">
        <img src="/facebook.png" alt="" />
      </a>

      <a href="https://instagram.com/celleety_" target="_blank" rel="noreferrer" aria-label="Instagram">
        <img src="/instagram.png" alt="" />
      </a>

      <a href="mailto:cellehornada@gmail.com" aria-label="Email">
        <img src="/email.png" alt="" />
      </a>

      <a href="tel:+639929894035" aria-label="Phone">
        <img src="/phone.png" alt="" />
      </a>

      <a href="https://github.com/cellehornada-afk" target="_blank" rel="noreferrer" aria-label="GitHub">
        <img src="/github.png" alt="" />
      </a>
    </div>
  </div>
</section>

      
    </div>
    
  );
  


}

