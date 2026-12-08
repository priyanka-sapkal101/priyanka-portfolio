import { useEffect, useState } from 'react'
import './App.css'

const profile = {
  name: 'Priyanka Anil Sapkal',
  email: 'sapkalpriyanka777@gmail.com',
  phone: '+91 7410781884',
  github: 'https://github.com/priyanka-sapkal101',
  linkedin: 'https://www.linkedin.com/in/priyanka-sapkal-2a9496271/',
  resume: '/Priyanka-Sapkal-Resume.pdf',
}

const navigation = [
  ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Education', 'education'], ['Certifications', 'certifications'],
  ['Learning', 'learning'], ['Contact', 'contact'],
]

const skillGroups = [
  { title: 'Programming', icon: '</>', items: ['Python', 'SQL', 'JavaScript'] },
  { title: 'Data Analytics', icon: '▥', items: ['Data Cleaning', 'EDA', 'Data Transformation', 'Statistical Analysis', 'KPI Analysis', 'Trend Analysis', 'Customer Segmentation', 'Data Validation'] },
  { title: 'Visualization', icon: '▤', items: ['Power BI', 'DAX', 'Power Query', 'Excel', 'Pivot Tables', 'Recharts', 'Plotly', 'Dashboard Development'] },
  { title: 'AI & Computer Vision', icon: '✳', items: ['AI/ML Fundamentals', 'YOLO11', 'OpenCV', 'ByteTrack', 'Object Detection', 'Multi-Object Tracking'] },
  { title: 'Backend & Database', icon: '⌘', items: ['FastAPI', 'REST APIs', 'PostgreSQL', 'MySQL', 'SQLite', 'DBMS', 'RDBMS', 'SQL Joins', 'CTEs', 'Window Functions'] },
  { title: 'Tools & Technologies', icon: '⚙', items: ['React.js', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook', 'Git', 'GitHub', 'VS Code'] },
]

const projects = [
  {
    number: '01', category: 'AI & COMPUTER VISION', title: 'Vehicle Analytics System', subtitle: 'AI-Based Traffic Monitoring', visual: 'vehicle',
    description: 'An AI-powered traffic monitoring solution that detects, classifies, tracks, and counts vehicles from traffic video footage.',
    bullets: ['Used YOLO11 and OpenCV for vehicle detection and classification.', 'Implemented ByteTrack to assign unique IDs and monitor movement across a counting line.', 'Connected FastAPI REST APIs with a React dashboard for processed video, live statistics, and visual monitoring.', 'Stored vehicle information and crossing events in PostgreSQL.'],
    tools: ['Python', 'YOLO11', 'OpenCV', 'ByteTrack', 'FastAPI', 'React.js', 'PostgreSQL', 'Recharts'],
    link: 'https://github.com/priyanka-sapkal101/Vehicle-Analytics-System',
  },
  {
    number: '02', category: 'DATA ANALYTICS', title: 'RetailPulse', subtitle: 'E-Commerce Customer & Sales Analytics', visual: 'retail',
    description: 'An end-to-end analysis of Online Retail II data to uncover revenue trends, product performance, and customer behaviour.',
    bullets: ['Processed 1,067,371 records and removed 34,335 duplicates.', 'Prepared 1,007,913 sales records after handling missing values and invalid transactions.', 'Analysed total revenue of 20.48 million and identified November 2011 as the highest-revenue month.', 'Built SQL analysis and dashboards using Power BI, DAX, Streamlit, and Plotly.'],
    tools: ['Python', 'Pandas', 'SQL', 'Streamlit', 'Plotly', 'Power BI', 'DAX'],
    link: 'https://github.com/priyanka-sapkal101/ecommerce-customer-sales-analytics',
  },
  {
    number: '03', category: 'DATA ANALYTICS', title: 'Customer Shopping Behavior', subtitle: 'Customer & Purchase Insights', visual: 'shopping',
    description: 'Customer-level exploratory analysis and an interactive Power BI dashboard focused on purchasing patterns and customer segments.',
    bullets: ['Cleaned and analysed 3,900 customer records.', 'Handled missing review ratings with category-wise median imputation.', 'Used SQL, CTEs, and window functions to study purchasing behaviour, revenue, ratings, and discounts.', 'Segmented customers into New, Returning, and Loyal groups.'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'SQLite', 'Power BI', 'DAX', 'Power Query'],
    link: 'https://github.com/priyanka-sapkal101/customer_behaviour_analysis-',
  },
  {
    number: '04', category: 'DATA ANALYTICS', title: 'Customer Churn Analysis', subtitle: 'Telecom Churn & Retention', visual: 'churn',
    description: 'Explored telecom customer data to identify churn patterns, retention trends, customer segments, and factors associated with customer attrition.',
    bullets: ['Analysed telecom customer data to identify churn patterns.', 'Performed data cleaning and exploratory data analysis.', 'Explored high-risk customer segments and churn by contract type, tenure, and internet services.'],
    tools: ['Python', 'Pandas', 'EDA', 'Data Visualization'],
    link: 'https://github.com/priyanka-sapkal101/customer_behaviour_analysis-',
  },
  {
    number: '05', category: 'FULL-STACK DEVELOPMENT', title: 'Jeevandan', subtitle: 'Smart Blood Management Portal', visual: 'jeevandan',
    description: 'A MERN-stack blood management platform designed to support donor management and nearby blood-bank discovery.',
    bullets: ['Built role-based authentication and donor management.', 'Used Haversine distance calculation to locate nearby blood banks.', 'Implemented TOPSIS-based donor ranking.'],
    tools: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Leaflet'],
    link: 'https://github.com/coderp11/Jeevandan-TBP',
  },
  {
    number: '06', category: 'DATA ANALYTICS & MACHINE LEARNING', title: 'CleanML', subtitle: 'Smart Data Cleaning', visual: 'cleanml',
    description: 'An interactive Streamlit application for automated and customizable data cleaning workflows.',
    bullets: ['Supports missing-value treatment and duplicate removal.', 'Includes IQR-based outlier handling, categorical encoding, and feature scaling.', 'Generates data-quality visualizations and downloadable cleaning reports.'],
    tools: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly', 'ReportLab'],
    link: 'https://github.com/priyanka-sapkal101/CleanML-Smart-Data-Cleaning',
    demo: 'https://cleanml-smart-data-cleaning.streamlit.app/'
  },
]

const education = [
  { degree: 'Bachelor of Engineering – Computer Engineering', school: 'Savitribai Phule Pune University', detail: 'SVPM College of Engineering, Malegaon (Bk)', year: '2022–2026', score: 'CGPA: 8.32 / 10' },
  { degree: 'HSC (Class XII)', school: 'SPCT EXED Junior College, Baramati', year: '2022', score: '90.67%' },
  { degree: 'SSC (Class X)', school: 'M.E.S. High School, Baramati', year: '2020', score: '93.20%' },
]

const certifications = [
  { icon: '▤', title: 'SQL Fundamentals', provider: 'OneRoadMap' },
  { icon: '▦', title: 'Microsoft Excel', provider: 'OneRoadMap' },
  { icon: '⌘', title: 'Software Engineering Job Simulation', provider: 'Forage' },
]

function SectionHeading({ eyebrow, title, accent, note }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title} <span className="gradient-text">{accent}</span></h2>{note && <p className="section-note">{note}</p>}</div>
}

function ProjectVisual({ type }) {
  return <div className={`project-visual visual-${type}`} aria-hidden="true">
    <div className="visual-window"><i /><i /><i /></div>
    {type === 'vehicle' ? <div className="road-scene"><span className="road-line"/><span className="car car-one">▰</span><span className="car car-two">▰</span><span className="car car-three">▰</span><span className="detect-box box-one"/><span className="detect-box box-two"/></div> : null}
    {type === 'retail' ? <div className="chart-bars">{[35,54,45,69,58,82,74,95].map((h,i)=><span key={i} style={{height:`${h}%`}}/>)}<svg viewBox="0 0 300 110"><polyline points="5,85 45,65 80,72 115,42 150,52 185,27 220,38 255,12 295,20"/></svg></div> : null}
    {type === 'shopping' ? <div className="donut-wrap"><div className="donut"/><div className="legend"><b/><span/><b/><span/><b/><span/></div></div> : null}
    {type === 'churn' ? <div className="line-chart"><svg viewBox="0 0 300 130"><path d="M8 25 C55 35 45 90 95 75 S155 30 185 65 S240 100 292 28"/><circle cx="95" cy="75" r="6"/><circle cx="185" cy="65" r="6"/><circle cx="292" cy="28" r="6"/></svg></div> : null}
    {type === 'jeevandan' ? <div className="heart-visual">♥<span>+</span></div> : null}
    {type === 'cleanml' ? <div className="clean-visual"><span>CSV</span><b>→</b><span className="clean-check">✓</span><div/><div/><div/></div> : null}
  </div>
}

function App() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [typedText, setTypedText] = useState('')
  
  


  useEffect(() => {
  const sentence = 'Turning data into meaningful insights'
  let index = 0

  const timer = setInterval(() => {
    index++
    setTypedText(sentence.slice(0, index))

    if (index >= sentence.length) {
      clearInterval(timer)
    }
  }, 65)

  return () => clearInterval(timer)
}, [])

  useEffect(() => {
    const sections = ['home', ...navigation.map((item) => item[1])].map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 })
    sections.forEach((section) => observer.observe(section))
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target) }
      })
    }, { threshold: 0.08 })
    const revealTargets = document.querySelectorAll(`
  .reveal,
  .section-heading,
  .about-copy,
  .stat-card,
  .skill-card,
  .project-card,
  .education-card,
  .cert-card,
  .achievement-panel,
  .learning-grid article,
  .contact-panel
`)

revealTargets.forEach((element) => {
  element.classList.add('reveal')
  revealObserver.observe(element)
})
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      setShowTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { observer.disconnect(); revealObserver.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell">
    <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}/>
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu}>PS<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={closeMenu}>{label}</a>)}
        </div>
        <a className="nav-resume" href={profile.resume} download>Resume <span>↓</span></a>
      </nav>
    </header>

    <main>
      <section className="hero-section section-wrap" id="home">
        <div className="hero-copy reveal">
          <div className="availability"><span/> Open to entry-level opportunities</div>
          <h1>Hi, I’m <span className="gradient-text">Priyanka<br className="desktop-break"/> Sapkal</span></h1>
          <h2>Data Analyst <b>|</b> AI/ML Enthusiast <b>|</b> Computer Engineering Graduate</h2>
<div className="type-line">
  <span className="prompt">&gt;</span>
  {typedText}
  <span className="cursor">_</span>
</div>
          <p className="hero-description">I transform raw data into meaningful insights and build intelligent solutions using data analytics, machine learning, and Python.</p>
          <div className="hero-actions"><a className="button button-primary" href={profile.resume} download>⇩ Download Resume</a><a className="button button-outline" href="#projects">▱ Explore My Projects</a><a className="button button-quiet" href="#contact">✉ Contact Me</a></div>
          <div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">⌘</a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href={`mailto:${profile.email}`} aria-label="Email">✉</a></div>
        </div>
       <div className="hero-art reveal">
  <div className="portrait-frame">
  <img
    src="/profile.jpeg"
    alt="Priyanka Sapkal"
    className="portrait-photo"
  />
</div>

  

  
</div>
      </section>

      <section id="about" className="section-wrap section-block">
        <SectionHeading eyebrow="01 / ABOUT" title="Curious about data," accent="driven by AI" />
        <div className="about-layout"><p className="about-copy">Computer Engineering graduate with a CGPA of 8.32/10 and hands-on project experience in AI-based solutions, data analytics, dashboard development, Python, and SQL. I enjoy exploring datasets, performing exploratory data analysis, building practical prototypes, integrating APIs, and translating data into actionable insights. I’m interested in digitalization, business process improvement, AI-enabled solutions, and solution development.</p>
          <div className="stats-grid"><div className="stat-card"><span>⌂</span><strong>B.E.</strong><b>Computer Engineering</b><small>CGPA 8.32 / 10</small></div><div className="stat-card"><span>✳</span><strong>2</strong><b>Core focus areas</b><small>Data Analytics & AI/ML</small></div><div className="stat-card"><span>▤</span><strong>6</strong><b>Featured projects</b><small>Analytics, AI & development</small></div><div className="stat-card"><span>✦</span><strong>96.84</strong><b>Naukri Campus percentile</b><small>Young Turks 2025</small></div></div>
        </div>
      </section>

      <section id="skills" className="section-wrap section-block">
        <SectionHeading eyebrow="02 / SKILLS" title="Technical" accent="toolkit" note="Technologies and methods used across my academic and project work." />
        <div className="skills-grid">{skillGroups.map((group) => <article className="skill-card" key={group.title}><div className="skill-card-title"><span>{group.icon}</span><h3>{group.title}</h3></div><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section id="projects" className="section-wrap section-block">
        <SectionHeading eyebrow="03 / PROJECTS" title="Selected" accent="work" note="Hands-on work across analytics dashboards, customer insights, computer vision, and full-stack engineering." />
        <div className="projects-grid">{projects.map((project) => <article className="project-card" key={project.number}><ProjectVisual type={project.visual}/><div className="project-content"><div className="project-meta"><span>{project.number}</span><small>{project.category}</small></div><h3>{project.title}</h3><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><ul>{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="project-tags">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div><div className="project-actions">
  <a
    className="project-link"
    href={project.link}
    target="_blank"
    rel="noreferrer"
  >
    GitHub <span>↗</span>
  </a>

  {project.demo && (
    <a
      className="project-link demo-link"
      href={project.demo}
      target="_blank"
      rel="noreferrer"
    >
      Live Demo <span>↗</span>
    </a>
  )}
</div></div></article>)}</div>
      </section>

      <section id="education" className="section-wrap section-block">
        <SectionHeading eyebrow="04 / EDUCATION" title="Academic" accent="journey" />
        <div className="education-timeline">{education.map((item) => <article className="education-card" key={item.degree}><div className="timeline-icon">⌂</div><div className="education-top"><h3>{item.degree}</h3><span>{item.year}</span></div><p>{item.school}</p>{item.detail && <small>{item.detail}</small>}<strong>{item.score}</strong></article>)}</div>
      </section>

      <section id="certifications" className="section-wrap section-block">
        <SectionHeading eyebrow="05 / CERTIFICATIONS" title="Certifications &" accent="achievements" />
        <div className="cert-grid">{certifications.map((item) => <article className="cert-card" key={item.title}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.provider}</p></div></article>)}</div>
        <div className="achievement-panel"><h3>🏅 More achievements</h3><div className="achievement-grid"><p><b>96.84 percentile</b><span>Naukri Campus Young Turks 2025</span></p><p><b>First Prize Winner</b><span>CreTechNova 2K24 – College-Level Technical Competition</span></p></div></div>
      </section>

      <section id="learning" className="section-wrap section-block">
        <SectionHeading eyebrow="06 / LEARNING" title="Always" accent="learning" note="Areas I continue to explore through hands-on practice and project development." />
        <div className="learning-grid"><article><span>01</span><h3>Data Analytics</h3><p>Exploratory analysis, KPI analysis, customer segmentation, and communicating insights through dashboards.</p></article><article><span>02</span><h3>AI & Computer Vision</h3><p>AI/ML fundamentals, object detection, multi-object tracking, and practical computer vision workflows.</p></article><article><span>03</span><h3>Backend & APIs</h3><p>REST API integration, FastAPI, relational databases, and connecting data services with interfaces.</p></article></div>
      </section>

      <section id="contact" className="section-wrap contact-section section-block">
        <div className="contact-panel"><div className="contact-copy"><p className="eyebrow">07 / CONTACT</p><h2>Let’s Connect &<br/><span className="gradient-text">Build Something Amazing!</span></h2><p>Interested in an entry-level opportunity, a project collaboration, or a conversation about data and technology? I’d love to connect.</p><a className="email-pill" href={`mailto:${profile.email}`}>✉ <span>{profile.email}</span></a><a className="contact-social" href={profile.linkedin} target="_blank" rel="noreferrer">in <span>LinkedIn profile ↗</span></a><a className="contact-social" href={profile.github} target="_blank" rel="noreferrer">⌘ <span>GitHub profile ↗</span></a><p className="phone-line">☎ {profile.phone} · Baramati, Pune</p></div>
          <form className="contact-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(data.get('subject')); const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`); window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}` }}><div className="form-row"><label>Name<input name="name" placeholder="Your name" required/></label><label>Email<input name="email" type="email" placeholder="you@example.com" required/></label></div><label>Subject<input name="subject" placeholder="How can I help?" required/></label><label>Message<textarea name="message" rows="5" placeholder="Tell me about your opportunity or project..." required/></label><button className="button button-primary" type="submit">➤ Send Message</button><small>This opens your email application with your message prepared.</small></form>
        </div>
      </section>
    </main>

    <footer className="site-footer">© {new Date().getFullYear()} Priyanka Anil Sapkal · Baramati, Pune <span>Built with React</span></footer>
    {showTop && <button className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
  </div>
}

export default App
