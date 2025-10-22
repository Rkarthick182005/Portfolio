import React from 'react'
import { motion } from 'framer-motion'
import './App.css'

export default function App() {
  const [activeSection, setActiveSection] = React.useState('about')
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 })
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  React.useEffect(() => {
    const handleScroll = () => {
      // Update navbar background on scroll
      setScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['about', 'projects', 'skills', 'contact']
      const scrollPosition = window.scrollY + 200
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetBottom = offsetTop + element.offsetHeight
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const projects = [
    {
      title: 'Event Management System',
      desc: 'Architected a scalable event management solution leveraging Spring Boot microservices and React, enabling seamless registration workflows and intelligent scheduling.',
      tags: ['Spring Boot', 'React', 'MySQL'],
      color: '#00D9FF',
    },
    {
      title: 'Chess Academy',
      desc: 'Developed an AI-powered chess learning ecosystem with real-time move analysis, personalized training paths, and adaptive difficulty algorithms.',
      tags: ['React', 'AI', 'MySQL'],
      color: '#7C3AED',
    },
    {
      title: 'Attendance Management  System',
      desc: 'Engineered an automated facial recognition attendance system using computer vision, achieving 98% accuracy with OpenCV and Dlib integration.',
      tags: ['Python', 'OpenCV', 'Dlib'],
      color: '#F59E0B',
    },
    {
      title: 'LegalFlow – AI Legal Assistant',
      desc: 'Built an intelligent legal research platform powered by RAG architecture, knowledge graphs, and multilingual NLP for instant case law retrieval.',
      tags: ['AI', 'LegalTech', 'RAG'],
      color: '#10B981',
    },
    {
      title: 'Echo – UI/UX Prototype',
      desc: 'Designed a next-generation social platform with immersive user experiences, featuring integrated messaging, Q&A forums, and podcast streaming.',
      tags: ['Figma', 'UI/UX', 'Prototyping'],
      color: '#EC4899',
    },
  ]

  const skills = [
    { name: 'C++', level: 90 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'React', level: 88 },
    { name: 'Spring Boot', level: 85 },
    { name: 'GitHub', level: 92 },
    { name: 'Figma', level: 90 },
    { name: 'Prompt Engineering', level: 87 },
    { name: 'UI/UX Design', level: 93 },
  ]

  return (
    <div className="portfolio">
      {/* Cursor follower */}
      <div 
        className="cursor-glow"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />

      {/* FLOATING NAVBAR */}
      <header className={`nav-header ${scrolled ? 'scrolled' : ''}`}>
        <motion.div 
          className="nav-container"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
        >
          <motion.div 
            className="logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="logo-bracket">{}</span>
            PORTFOLIO
            <span className="logo-bracket">{}</span>
          </motion.div>
          <nav>
            {['About','Projects','Skills','Contact'].map((section, i) => (
              <motion.a
                key={section}
                href={`#${section.toLowerCase()}`}
                className={activeSection === section.toLowerCase() ? 'active' : ''}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <span className="nav-number">0{i + 1}</span>
                {section}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      </header>

      {/* HERO SECTION */}
      <section id="about" className="hero">
        <div className="hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="hero-welcome"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Welcome to my Portfolio
            </motion.div>
            <motion.h2 
              className="hero-name"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              KARTHICKKUMAR R
            </motion.h2>
            <motion.div 
              className="hero-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Full-Stack Developer & Designer
            </motion.div>
            <h1>
              <span className="gradient-text">Crafting Digital</span>
              <br />
              Experiences That
              <br />
              <span className="outline-text">Inspire</span>
            </h1>
            <p>I transform ideas into pixel-perfect, high-performance applications. Specializing in full-stack development, UI/UX design, and AI-driven solutions that push boundaries.</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">5+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Dedication</span>
              </div>
            </div>
            <div className="hero-buttons">
              <motion.a 
                href="#projects" 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Work
                <span className="btn-arrow">→</span>
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="floating-card card-1">
              <div className="card-icon">💻</div>
              <div>Full-Stack Dev</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-icon">🎨</div>
              <div>UI/UX Design</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-icon">🤖</div>
              <div>AI Solutions</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-number">02</span>
          <h2>Featured Projects</h2>
          <p className="section-subtitle">Showcasing innovation through code and design</p>
        </motion.div>
        
        <div className="project-list">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              className="project-item"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="project-number" style={{ color: p.color }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="project-content">
                <div className="project-header">
                  <h3>{p.title}</h3>
                  <motion.div 
                    className="project-link"
                    style={{ background: p.color }}
                    whileHover={{ scale: 1.1, rotate: 45 }}
                  >
                    →
                  </motion.div>
                </div>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => (
                    <span key={t} style={{ borderColor: p.color }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-gradient" style={{ background: `linear-gradient(135deg, ${p.color}22, transparent)` }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="skills">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-number">03</span>
          <h2>Technical Arsenal</h2>
          <p className="section-subtitle">Tools and technologies I work with</p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  className="skill-progress"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="soft-skills"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>Core Competencies</h3>
          <div className="soft-skills-list">
            {['Problem Solving', 'Team Collaboration', 'Agile Methodology', 'Time Management', 'Creative Thinking', 'Communication'].map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, x: 5 }}
              >
                ✦ {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-number">04</span>
          <h2>Let's Collaborate</h2>
          <p className="section-subtitle">Have a project in mind? Let's make it happen</p>
        </motion.div>

        <div className="contact-container">
          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="5" placeholder="Tell me about your project..."></textarea>
              </div>
              <motion.button 
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
                <span className="btn-arrow">→</span>
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <div className="contact-details">
                <h4>Email</h4>
                <p>rkarthick182005@gmail.com</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <div className="contact-details">
                <h4>Phone</h4>
                <p>+91 9789648050</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>Dindigul, India</p>
              </div>
            </div>
            
            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="social-icons">
                {['LinkedIn', 'GitHub', 'Twitter', 'Dribbble'].map((social) => (
                  <motion.a
                    key={social}
                    href="#"
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div className="footer-left">
            <div className="logo">
              <span className="logo-bracket">{'<'}</span>
              KR
              <span className="logo-bracket">{'/>'}</span>
            </div>
            <p>Designing the future, one pixel at a time.</p>
          </div>
          <div className="footer-right">
            <p>© 2025 KarthickKumar R. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}