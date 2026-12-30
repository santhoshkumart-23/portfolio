import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const projects = [
  {
    number: "01",
    title: "EV Battery Overheat Prevention and Management System",
    category: "EV TECHNOLOGY · EMBEDDED SYSTEMS",
    description: "A prototype designed to monitor battery temperature and electrical parameters, display live readings, and support temperature-based cooling control.",
    tags: ["ESP32", "INA219", "DS18B20", "OLED", "Cooling control"],
    visual: "battery",
  },
  {
    number: "02",
    title: "Piezoelectric Footstep Power Generator",
    category: "RENEWABLE ENERGY",
    description: "A footstep energy-harvesting project that uses piezoelectric elements to convert applied mechanical pressure into electrical energy.",
    tags: ["Piezoelectric", "Rectifier", "Energy harvesting", "Arduino"],
    visual: "piezo",
  },
  {
    number: "03",
    title: "Line Follower Robot",
    category: "ROBOTICS · AUTOMATION",
    description: "An embedded robotics project that uses a sensor array and motor control to detect and follow a marked path.",
    tags: ["Sensors", "Motor driver", "Embedded C", "Robotics"],
    visual: "robot",
  },
  {
    number: "04",
    title: "Smart PPG Watch",
    category: "WEARABLE TECHNOLOGY",
    description: "A wearable monitoring prototype built around an optical pulse sensor, microcontroller, and display for showing sensor readings.",
    tags: ["Arduino Nano", "MAX30105", "OLED", "Wearable"],
    visual: "watch",
  },
];

const skills = [
  ["C Programming", "CODE"],
  ["Python", "CODE"],
  ["Embedded Systems", "CORE"],
  ["Arduino", "HARDWARE"],
  ["ESP32", "HARDWARE"],
  ["Electrical Circuits", "CORE"],
  ["Digital Electronics", "CORE"],
  ["Sensors & Instrumentation", "CORE"],
  ["IoT Development", "TECH"],
  ["PCB Design", "TECH"],
];

function ProjectArt({ type }) {
  return <div className={`project-art art-${type}`} aria-hidden="true">
    <div className="art-grid" />
    {type === "battery" && <><div className="battery-pack"><i/><i/><i/><span>EV / BMS</span></div><div className="art-line line-a"/><div className="art-line line-b"/><b className="art-chip">TEMP · VOLT · CURRENT</b></>}
    {type === "piezo" && <><div className="footstep"><span>ENERGY</span></div><div className="pulse p1"/><div className="pulse p2"/><div className="pulse p3"/><b className="art-chip">MECHANICAL → ELECTRICAL</b></>}
    {type === "robot" && <><div className="robot-body"><div className="robot-eye"/><div className="robot-eye"/><div className="robot-sensor"/></div><div className="robot-track"/><b className="art-chip">SENSE · DECIDE · MOVE</b></>}
    {type === "watch" && <><div className="watch-strap top"/><div className="watch-face"><span>PPG</span><strong>♥</strong><small>LIVE SENSOR</small></div><div className="watch-strap bottom"/><b className="art-chip">WEARABLE MONITOR</b></>}
    <span className="art-index">PROJECT / {type.toUpperCase()}</span>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const links = ["About", "Skills", "Projects", "Education", "Achievements", "Contact"];

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>SANTHOSH<span>.</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={closeMenu}>{link}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">LET'S CONNECT <span>↗</span></a>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE TO LEARN & BUILD <span className="eyebrow-line"/></div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Santhosh<br/><span>Kumar.</span></h1>
          <h2>Electrical and Electronics<br className="desktop-break"/> Engineering Student</h2>
          <p className="hero-description">Engineering ideas into reality. Exploring the intersection of electronics, embedded systems, and practical innovation.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View My Projects <span>↗</span></a>
            <a className="button button-ghost" href="#contact">Contact Me <span>→</span></a>
          </div>
          <div className="hero-social">
            <a href="https://github.com/santhoshkumart-23" target="_blank" rel="noreferrer">GITHUB ↗</a>
            <a href="https://www.linkedin.com/in/santhosh-kumar-b86068432/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
            <span>COIMBATORE, INDIA</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="visual-core"><div className="core-symbol">S<span>K</span></div><div className="core-caption">ENGINEERING<br/>IN PROGRESS</div></div>
          <div className="float-card card-top"><span className="mini-icon">⌘</span><div><b>BUILD</b><small>Ideas into prototypes</small></div></div>
          <div className="float-card card-bottom"><span className="mini-icon">⌁</span><div><b>EXPLORE</b><small>Learn by creating</small></div></div>
          <div className="visual-label label-left">ELECTRONICS / 01</div><div className="visual-label label-right">EST. 2026</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading"><p className="section-kicker">01 / ABOUT</p><h2>Curiosity meets<br/><span>engineering.</span></h2></div>
        <div className="about-content">
          <p className="lead">I’m a first-year BE Electrical and Electronics Engineering student at KPR Institute of Engineering and Technology.</p>
          <p>I enjoy understanding how electronic systems work and turning what I learn into practical projects. My interests include embedded systems, sensors, microcontrollers, electrical circuits, and emerging technology.</p>
          <p>I believe every prototype is an opportunity to learn, test an idea, and improve the way things work.</p>
          <a className="text-link" href="#projects">EXPLORE MY WORK <span>↗</span></a>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading"><p className="section-kicker">02 / CAPABILITIES</p><h2>Tools for the<br/><span>next idea.</span></h2></div>
        <div className="skills-wrap">
          <p className="skills-note">A growing toolkit across programming, electronics, and prototyping.</p>
          <div className="skills-grid">{skills.map(([name, group], i) => <div className="skill" key={name}><span className="skill-number">{String(i+1).padStart(2,"0")}</span><b>{name}</b><small>{group}</small><span className="skill-arrow">↗</span></div>)}</div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="projects-heading"><div><p className="section-kicker">03 / SELECTED WORK</p><h2>Projects in<br/><span>progress & practice.</span></h2></div><p className="projects-intro">Four builds that reflect my interest in energy, embedded electronics, robotics, and wearable technology.</p></div>
        <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.number}>
          <ProjectArt type={project.visual}/>
          <div className="project-info"><div className="project-meta"><span>{project.category}</span><span>/{project.number}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        </article>)}</div>
      </section>

      <section className="section education-section" id="education">
        <div className="section-heading"><p className="section-kicker">04 / EDUCATION</p><h2>Building a<br/><span>strong foundation.</span></h2></div>
        <div className="education-card"><div className="edu-year">2026 — 2030 <span>EXPECTED</span></div><div><p className="edu-type">UNDERGRADUATE DEGREE</p><h3>BE — Electrical and Electronics Engineering</h3><p className="edu-place">KPR Institute of Engineering and Technology</p><p className="edu-detail">First Year · Coimbatore, Tamil Nadu</p></div><div className="edu-mark">EEE</div></div>
      </section>

      <section className="section achievements-section" id="achievements">
        <div className="section-heading"><p className="section-kicker">05 / MILESTONES</p><h2>Learning by<br/><span>doing.</span></h2></div>
        <div className="achievement-list">
          <div className="achievement"><span>01</span><div><h3>Project Development</h3><p>Completed a Piezoelectric Footstep Power Generator project.</p></div><b>↗</b></div>
          <div className="achievement"><span>02</span><div><h3>EV Battery Project</h3><p>Developed an EV battery overheat prevention and management prototype.</p></div><b>↗</b></div>
          <div className="achievement"><span>03</span><div><h3>Technical Exposure</h3><p>Participated in technical symposiums and project expos.</p></div><b>↗</b></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section contact-inner"><div><p className="section-kicker">06 / CONTACT</p><h2>Have an idea?<br/><span>Let's connect.</span></h2><p className="contact-copy">Open to learning, collaborating, and discussing engineering projects.</p><a className="button button-primary" href="mailto:santhoshthirumal911@gmail.com">Send an Email <span>↗</span></a></div>
          <div className="contact-links">
            <a href="mailto:santhoshthirumal911@gmail.com"><span>EMAIL</span><b>santhoshthirumal911@gmail.com</b><i>↗</i></a>
            <a href="https://github.com/santhoshkumart-23" target="_blank" rel="noreferrer"><span>GITHUB</span><b>santhoshkumart-23</b><i>↗</i></a>
            <a href="https://www.linkedin.com/in/santhosh-kumar-b86068432/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><b>Santhosh Kumar</b><i>↗</i></a>
            <div className="contact-location"><span>LOCATION</span><b>Coimbatore, Tamil Nadu, India</b></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home">SANTHOSH<span>.</span></a><p>Engineering ideas into reality.</p><a className="back-top" href="#home">BACK TO TOP ↑</a><small>© 2026 SANTHOSH KUMAR. BUILT WITH CURIOSITY.</small></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
