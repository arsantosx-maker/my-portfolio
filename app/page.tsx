'use client';

import Image from 'next/image';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // set year
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }

    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link');

    const onScroll = () => {
      const y = window.scrollY + window.innerHeight / 3;

      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        const id = sec.getAttribute('id');

        const link = document.querySelector<HTMLAnchorElement>(
          `.nav-link[href="#${id}"]`
        );

        if (y >= top && y < bottom) {
          navLinks.forEach((a) => a.classList.remove('active'));
          link?.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
  <header className="site-header">
    <div className="container header-inner">
      <div className="logo">
        My<span>Portfolio</span>
      </div>
      <nav className="nav">
        <a href="#home" className="nav-link active">
          Home
        </a>
        <a href="#about" className="nav-link">
          About Me
        </a>
        <a href="#projects" className="nav-link">
          Projects
        </a>
        <a href="#learnings" className="nav-link">
          Learnings
        </a>
      </nav>
    </div>
  </header>
  {/*HERO / HOME*/}
  <section id="home" className="hero">
    <div className="container hero-grid">
      <div className="hero-left">
        <div className="badge">🛠️ Crafting my Creative Journey</div>
        <h1 className="hero-title">
          A <span>Path</span> of my
          <span className="big">Learning</span>
          and <span className="big">Creativity</span>
        </h1>
        <p className="hero-sub">
          A journey that began with Curiosity and grew into a passion for
          designing and creating with purpose and heart.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#projects">
            Explore
          </a>
          <a className="btn btn-ghost" href="#about">
            Enjoy
          </a>
        </div>
      </div>
      <aside className="hero-right">
        <div className="robot-wrap">
          <img src="Image/Robot.png" alt="Robot Mascot" className="robot-img" />
        </div>
        <p className="hero-intro">
          Hello! I'm <strong>Alexander Santos</strong>
        </p>
      </aside>
    </div>
  </section>
  {/* LEARNINGS / CENTERED TEXT*/}
  <section id="learnings" className="learnings">
    <div className="container narrow">
      <blockquote>
        <p>
          “I'm currently exploring and learning a variety of applications to
          further enhance my skills in <strong>coding</strong>,{" "}
          <strong>video editing</strong>, and <strong>photography</strong>.
          believe continuous learning plays a big role in Personal and
          Professional Growth. By Developing these Creative and Technical
          Skills, I aim to Expand my Knowledge, Improve my Craft, and Prepare
          Myself for Future Opportunities in both the Tech and Creative Fields.”
        </p>
      </blockquote>
    </div>
  </section>
  {/*ABOUT*/}
  <section id="about" className="about">
    <div className="container about-grid">
      <div className="profile-card">
        <div className="avatar" aria-hidden="true">
          A
        </div>
        <h2>Alexander R. Santos</h2>
        <p className="muted">
          I'm a Computer Science student driven by curiosity and a passion for
          innovation. I enjoy creating solutions through technology and
          improving my craft for future opportunities.
        </p>
        <div className="info-row">
          <div className="info-item">
            📍 Zone 2, Tagongtong Goa Camarines Sur
          </div>
          <div className="info-item">🎂 September 06, 2005</div>
        </div>
        <div className="cards-grid">
          <div className="mini-card">Figma</div>
          <div className="mini-card">
            Email
            <br />
            <small>alexander.rsantos06@gmail.com</small>
          </div>
          <div className="mini-card">
            Facebook
            <br />
            <small>Alexander Santos </small>{" "}
          </div>
          <div className="mini-card instagram">
            Instagram
            <br />
            <small>ja.e_won05</small>
          </div>
        </div>
      </div>
      <div className="about-right">
        {/* info boxes (hobbies, education, motivation) */}
        <div className="info-box">
          <h3>Tech &amp; Lifestyle Hobbies</h3>
          <ul>
            <li>Learning HTML, CSS, Python</li>
            <li>Reading tech books</li>
            <li>Sports / fitness</li>
          </ul>
        </div>
        <div className="info-box">
          <h3>Personal Hobbies</h3>
          <ul>
            <li>Dancing (Ballroom, Modern, Hip-hop)</li>
            <li>Drawing / Digital art</li>
            <li>Photography / Videography</li>
          </ul>
        </div>
        <div className="info-box highlight">
          <h3>Education</h3>
          <p>3rd Year Computer Science Student at Partido State University</p>
        </div>
        <div className="info-box">
          <h3>Motivation</h3>
          <p>
            “In the world of code, every error is a lesson, and every fix is a
            step toward mastery.”
          </p>
        </div>
      </div>
    </div>
  </section>
  {/*  PROJECTS*/}
  <section id="projects" className="projects">
    <div className="container projects-grid">
      <div className="gallery">
        <img
          src="Image/Screenshot 2025-11-02 at 11.28.53 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
        <img
          src="Image/Screenshot 2025-11-02 at 11.29.06 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
        <img
          src="Image/Screenshot 2025-11-02 at 11.29.14 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
        <img
          src="Image/Screenshot 2025-11-02 at 11.29.28 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
        <img
          src="Image/Screenshot 2025-11-02 at 11.29.44 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
        <img
          src="Image/Screenshot 2025-11-02 at 11.29.37 PM.png"
          alt="Alexander R. Santos"
          className="avatar-img"
        />
      </div>
      <div className="project-detail">
        <h2>
          Example <span>Project</span>
        </h2>
        <p>
          A creative portfolio showcasing design work done in Canva and Figma.
          Explore UI layouts, posters, and visual concepts that reflect my
          growing skills in digital design and UI mockups.
        </p>
        <div className="project-preview">
          <div className="mockup-grid">
            <img
              src="Image/Screenshot 2025-11-02 at 11.44.27 PM.png"
              alt="Alexander R. Santos"
              className="avatar-img"
            />
            <img
              src="Image/Red and White Y2K Collage About Me Instagram Post_20250413_093045_0000.png"
              alt="Alexander R. Santos"
              className="avatar-img"
            />
            <img
              src="Image/shepherdddd.jpg"
              alt="Alexander R. Santos"
              className="avatar-img"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
  {/*FOOTER / CONTACT*/}
  <footer className="site-footer">
    <div className="container footer-inner">
      <div>
        © <span id="year" /> Alexander R. Santos
      </div>
    </div>
  </footer>
</>
  );
}
