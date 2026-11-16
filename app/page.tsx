"use client";

import { useEffect, useState } from "react";
import {
  FiArrowUpRight, FiCode, FiPenTool, FiLayers,
  FiMail, FiMapPin, FiDownload, FiMenu, FiX, FiGithub,
  FiLinkedin, FiInstagram, FiExternalLink, FiChevronDown, FiBriefcase, FiCompass, FiAward
} from "react-icons/fi";
import {
  SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiVuedotjs, SiNodedotjs,
  SiTailwindcss, SiMongodb, SiGit, SiFigma, SiWordpress, SiAdobephotoshop
} from "react-icons/si";

const projects = [
  { title: "Agroease", type: "E-commerce platform", category: "Web Development", image: "/Img/e-commerce1.webp", description: "An agricultural commerce experience designed to connect customers with products and make discovery and purchasing easier.", stack: ["React.js", "Node.js", "MongoDB"], link: "https://agroease.trade" },
  { title: "Currently.ng", type: "News & current affairs", category: "Web Development", image: "/Img/Currently.webp", description: "A digital news platform concept focused on presenting current affairs and editorial content in a clear, accessible format.", stack: ["Vue.js", "Tailwind CSS"], link: "https://currently-ng.vercel.app" },
  { title: "KaliCards", type: "Artwork & Blog", category: "Web Development", image: "/Img/Kaliandcards.webp", description: "A platform concept for a client who is an artist.", stack: ["Next.js", "Node.js", "MongoDB"], link: "https://kalicardsandcanvas.org/" },
  { title: "Chai", type: "Restaurant", category: "Web Development", image: "/Img/Chai.webp", description: "A coffee shop demo ordering platform.", stack: ["Vue.js", "Tailwind CSS"], link: "https://chai-kitchen-5qxt.vercel.app/" },
  { title: "Mcdelyt", type: "Brand & product design", category: "Design", image: "/Img/Bay.webp", description: "Brand identity and product presentation work with a focus on clean visual direction.", stack: ["Photoshop", "Illustrator"] },
  { title: "Creative artwork", type: "Graphic design", category: "Design", image: "/Img/War.webp", description: "Promotional graphic design exploring strong composition, typography and visual storytelling.", stack: ["Adobe Photoshop"] },
];

const services = [
  { icon: FiCode, title: "Web development", text: "Responsive, purposeful websites and web experiences built around your business goals." },
  { icon: FiLayers, title: "UI & product design", text: "Clear interfaces and thoughtful user journeys that make digital products easier to use." },
  { icon: FiPenTool, title: "Graphic design", text: "Visual assets and brand communication that help businesses show up consistently." },
];

const skills = [
  { name: "JavaScript", icon: SiJavascript }, { name: "TypeScript", icon: SiTypescript },
  { name: "React.js", icon: SiReact }, { name: "Next.js", icon: SiNextdotjs },
  { name: "Vue.js", icon: SiVuedotjs }, { name: "Node.js", icon: SiNodedotjs },
  { name: "Tailwind CSS", icon: SiTailwindcss }, { name: "MongoDB", icon: SiMongodb },
  { name: "Git", icon: SiGit }, { name: "Figma", icon: SiFigma },
  { name: "WordPress", icon: SiWordpress }, { name: "Adobe Photoshop", icon: SiAdobephotoshop }
];

const experience = [
  { role: "Junior IT Coordinator / Graphic Designer", company: "Stevenhills Ltd · Mauritius", date: "Sep 2025 — Present", detail: "Coordinate day-to-day IT support, assist with hardware and software issues, maintain applications and create visual communication materials." },
  { role: "Content Writer & WordPress Developer Intern", company: "TBI · Mauritius", date: "Jun 2025 — Aug 2025", detail: "Supported website content, WordPress updates and digital publishing tasks." },
  { role: "IT / Web Development", company: "AgroEase Ltd · Nigeria", date: "Oct 2023 — Present", detail: "Contribute to digital operations, website development and technology initiatives." },
  { role: "IT / Web Development", company: "Malachy Microfinance Bank · Nigeria", date: "Jun 2023 — Present", detail: "Support website and IT-related initiatives for the organisation." },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered = projects.filter((project) => filter === "All" || project.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeProject]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header">
        <nav className="nav-shell container">
        <a href="#home" className="brand">
  <span className="brand-mark">
    <img src="/Img/favicon-512.png" alt="" />
  </span>
  <span>JOSHUA<span className="brand-dot">.</span></span>
</a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <FiX /> : <FiMenu />}</button>
          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {["Home", "About", "Services", "Experience", "Work"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <FiArrowUpRight /></a>
          </div>
        </nav>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-grid" />
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="container hero-content">
          <Reveal>
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</div>
            <p className="hero-intro">Hello, I&apos;m</p>
            <h1>Joshua <span className="gradient-text">Iyoha.</span></h1>
            <h2>Full-stack Developer <span className="muted">&</span><br/><span className="gradient-text">Digital Creative.</span></h2>
            <p className="hero-copy">I build thoughtful digital experiences where technology meets creativity. From responsive websites to engaging visual designs.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <FiArrowUpRight /></a>
              <a className="button button-ghost" href="/CV/JOSHUA IYOHA CURRICULUM VITAE.pdf" target="_blank" rel="noreferrer"><FiDownload /> Download CV</a>
            </div>
            <div className="hero-meta"><span><FiMapPin /> Mauritius · Working worldwide</span><span className="meta-line" /><span>Web · Design · Digital</span></div>
          </Reveal>
          <Reveal className="hero-visual-wrap">
            <div className="hero-visual">
              <div className="visual-glow" />
              <div className="visual-frame">
                <img src="/Img/joshua-profile.png" alt="Joshua Iyoha" className="hero-portrait" />
                <div className="portrait-overlay" />
                <div className="visual-caption"><span>DESIGN MINDED.</span><strong>TECH DRIVEN.</strong></div>
              </div>
              <div className="floating-chip chip-top"><span className="chip-icon"><FiCode /></span><span><b>Clean code</b><small>Built with purpose</small></span></div>
              <div className="floating-chip chip-bottom"><span className="chip-icon"><FiPenTool /></span><span><b>Creative thinking</b><small>Design that connects</small></span></div>
              <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            </div>
          </Reveal>
        </div>
        <a href="#about" className="scroll-cue"><span /> Scroll to explore <FiChevronDown /></a>
      </section>

      <section id="about" className="section container">
        <Reveal><div className="section-kicker">01 / A LITTLE ABOUT ME</div><div className="section-heading-row"><h2>Curiosity meets<br/><span className="gradient-text">craft.</span></h2><p className="section-lead">I&apos;m a developer and digital creative who enjoys turning ideas into useful, engaging experiences.</p></div></Reveal>
        <Reveal className="about-panel">
          <div className="about-copy"><p>I combine a background in computer science with a strong interest in design and problem-solving. I enjoy working across the digital process;  understanding a challenge, shaping an experience and bringing it to life.</p><p>Whether I&apos;m developing a website, refining an interface or creating visual content, my focus is on thoughtful details, usability and meaningful outcomes.</p><a href="#contact" className="text-link">Let&apos;s create something <FiArrowUpRight /></a></div>
          <div className="about-stats">
            <div className="about-stat"><span className="stat-icon"><FiBriefcase /></span><span><strong>20<span>+</span></strong><small>Projects & creative work</small></span></div>
            <div className="about-stat"><span className="stat-icon"><FiLayers /></span><span><strong>03</strong><small>Creative disciplines: development, UI design and graphic design</small></span></div>
            <div className="about-stat"><span className="stat-icon"><FiAward /></span><span><strong>BSc</strong><small>Computer Science · Systems Engineering</small></span></div>
          </div>
        </Reveal>
      </section>

      <section id="services" className="section section-alt">
        <div className="container"><Reveal><div className="section-kicker">02 / WHAT I DO</div><div className="section-heading-row"><h2>Ideas into<br/><span className="gradient-text">experiences.</span></h2><p className="section-lead">A blend of technical thinking and creative execution to help bring digital ideas to life.</p></div></Reveal>
          <div className="service-grid">{services.map((service, index) => { const Icon = service.icon; return <Reveal key={service.title}><article className="service-card"><div className="service-top"><span className="service-icon"><Icon /></span><span className="service-number">0{index + 1}</span></div><h3>{service.title}</h3><p>{service.text}</p><span className="card-arrow"><FiArrowUpRight /></span></article></Reveal>; })}</div>
        </div>
      </section>

      <section id="experience" className="section container">
        <Reveal><div className="section-kicker">03 / THE JOURNEY</div><div className="section-heading-row"><h2>Experience &<br/><span className="gradient-text">growth.</span></h2><p className="section-lead">A snapshot of the roles and collaborations that have shaped my approach to technology and creative work.</p></div></Reveal>
        <div className="timeline">{experience.map((item, index) => <Reveal key={item.company}><article className="timeline-item"><div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div><div className="timeline-card"><div className="timeline-date">{item.date}</div><h3>{item.role}</h3><div className="timeline-company">{item.company}</div><p>{item.detail}</p></div></article></Reveal>)}</div>
      </section>

      <section className="section section-alt" id="skills">
        <div className="container"><Reveal><div className="section-kicker">04 / MY TOOLKIT</div><div className="section-heading-row"><h2>Tools for<br/><span className="gradient-text">the job.</span></h2><p className="section-lead">A growing toolkit across development, design and digital production.</p></div></Reveal><Reveal><div className="skill-cloud">{skills.map((skill, i) => { const Icon = skill.icon; return <span className="skill-pill" key={skill.name} style={{ animationDelay: `${i * 45}ms` }}><Icon aria-hidden="true" /><span>{skill.name}</span></span>; })}</div></Reveal></div>
      </section>

      <section id="work" className="section container">
        <Reveal><div className="section-kicker">05 / SELECTED WORK</div><div className="section-heading-row"><h2>Made with<br/><span className="gradient-text">intention.</span></h2><p className="section-lead">A selection of development and design work. Each project is an opportunity to solve a problem and make something useful.</p></div></Reveal>
        <div className="filter-row">{["All", "Web Development", "Design"].map((item) => <button key={item} className={`filter-button ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="project-grid" key={filter}>{filtered.map((project, index) => <button key={project.title} className="project-card project-card-enter" onClick={() => setActiveProject(project)}><div className="project-image-wrap"><img src={project.image} alt={`${project.title} project preview`} /><span className="project-open"><FiArrowUpRight /></span></div><div className="project-info"><div><span className="project-type">{project.type}</span><h3>{project.title}</h3></div><span className="project-index">0{index + 1}</span></div></button>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orb" />
        <div className="container contact-content"><Reveal><div className="section-kicker">06 / HAVE A PROJECT IN MIND?</div><h2>Let&apos;s make<br/><span className="gradient-text">it happen.</span></h2><p>Have an idea, a challenge or an opportunity? I&apos;d love to hear about it.</p><a className="button button-primary contact-button" href="mailto:jiyoha79@gmail.com">Start a conversation <FiArrowUpRight /></a><div className="contact-details"><a href="mailto:jiyoha79@gmail.com"><FiMail /> jiyoha79@gmail.com</a><span><FiMapPin /> Mauritius</span></div></Reveal></div>
      </section>

      <footer className="footer"><div className="container footer-inner"><a href="#home" className="brand footer-brand">
  <span className="brand-mark">
    <img src="/Img/favicon-512.png" alt="" />
  </span>

  <span>
    JOSHUA<span className="brand-dot">.</span>
  </span>
</a><p>Designed & built by Joshua Iyoha.. © {year}</p><div className="social-links"><a href="https://www.linkedin.com/" aria-label="LinkedIn"><FiLinkedin /></a><a href="https://github.com/" aria-label="GitHub"><FiGithub /></a><a href="https://www.instagram.com/" aria-label="Instagram"><FiInstagram /></a></div></div></footer>

      {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)}><div className="project-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close"><FiX /></button><div className="modal-image-frame"><img src={activeProject.image} alt={activeProject.title} /></div><div className="modal-body"><span className="project-type">{activeProject.type}</span><h2>{activeProject.title}</h2><p>{activeProject.description}</p><div className="modal-stack">{activeProject.stack.map((item) => <span key={item}>{item}</span>)}</div>{activeProject.link && <a className="text-link" href={activeProject.link} target="_blank" rel="noreferrer">Visit project <FiExternalLink /></a>}</div></div></div>}
    </main>
  );
}
