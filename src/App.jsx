import { useEffect, useState } from "react";
import "./App.css";

// const certificates = [
//   {
//     name: "Operating Systems Course",
//     issuer: "Slayor.org University",
//     category: "Academic & Community",
//     tag: "Computer Science",
//   },
//   {
//     name: "Cognitive Skills Championship",
//     issuer: "Sreenidhi University",
//     category: "Academic & Community",
//     tag: "Participation",
//   },
//   {
//     name: "What Is Generative AI?",
//     issuer: "LinkedIn Learning",
//     category: "AI & Data",
//     tag: "Artificial Intelligence",
//   },
//   {
//     name: "Climate Change",
//     issuer: "Indian School of Business",
//     category: "Academic & Community",
//     tag: "Sustainability",
//   },
//   {
//     name: "Data Structures in C",
//     issuer: "Great Learning",
//     category: "Programming",
//     tag: "Programming",
//   },
//   {
//     name: "Data Structures Through C",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Programming",
//   },
//   {
//     name: "500 Difficulty Rating",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Achievement",
//   },
//   {
//     name: "Algorithmic Problem Solving",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Algorithms",
//   },
//   {
//     name: "Design and Analysis of Algorithms",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Algorithms",
//   },
//   {
//     name: "Full Stack Development - Front End",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Web Development",
//   },
//   {
//     name: "Object Oriented Programming Through Java",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Java",
//   },
//   {
//     name: "Programming Through Python",
//     issuer: "CodeChef",
//     category: "Programming",
//     tag: "Python",
//   },
//   {
//     name: "Exploratory Data Analysis",
//     issuer: "FutureSkills",
//     category: "AI & Data",
//     tag: "Data Analytics",
//   },
//   {
//     name: "Acquiring Data",
//     issuer: "FutureSkills",
//     category: "AI & Data",
//     tag: "Data Analytics",
//   },
//   {
//     name: "Social Internship Programme",
//     issuer: "Sreenidhi University",
//     category: "Academic & Community",
//     tag: "Social Impact",
//   },
// ];

const BASE_URL = import.meta.env.BASE_URL;

const certificatePdf = (file) =>
  `${BASE_URL}certificates/${file}`;

const certificatePreview = (file) =>
  `${BASE_URL}certificates/previews/${file}`;

const certificates = [
  {
    name: "Operating Systems",
    issuer: "Saylor.org University",
    category: "Programming",
    tag: "Operating Systems",
    pdf: certificatePdf("operating-systems-saylor.pdf"),
    preview: certificatePreview("operating-systems-saylor.jpg"),
  },
  {
    name: "Cognitive Skills Championship",
    issuer: "Sreenidhi University",
    category: "Academic & Community",
    tag: "Participation",
    pdf: certificatePdf("cognitive-skills-championship.pdf"),
    preview: certificatePreview("cognitive-skills-championship.jpg"),
  },
  {
    name: "What Is Generative AI?",
    issuer: "LinkedIn Learning",
    category: "AI & Data",
    tag: "Artificial Intelligence",
    pdf: certificatePdf("generative-ai-linkedin.pdf"),
    preview: certificatePreview("generative-ai-linkedin.jpg"),
  },
  {
    name: "Climate Change",
    issuer: "Indian School of Business",
    category: "Academic & Community",
    tag: "Sustainability",
    pdf: certificatePdf("climate-change-isb.pdf"),
    preview: certificatePreview("climate-change-isb.jpg"),
  },
  {
    name: "Data Structures in C",
    issuer: "Great Learning",
    category: "Programming",
    tag: "Programming",
    pdf: certificatePdf("data-structures-c-great-learning.pdf"),
    preview: certificatePreview("data-structures-c-great-learning.jpg"),
  },
  {
    name: "Data Structures Through C",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Programming",
    pdf: certificatePdf("data-structures-c-codechef.pdf"),
    preview: certificatePreview("data-structures-c-codechef.jpg"),
  },
  {
    name: "500 Difficulty Rating",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Achievement",
    pdf: certificatePdf("500-difficulty-rating-codechef.pdf"),
    preview: certificatePreview("500-difficulty-rating-codechef.jpg"),
  },
  {
    name: "Algorithmic Problem Solving",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Algorithms",
    pdf: certificatePdf("algorithmic-problem-solving-codechef.pdf"),
    preview: certificatePreview("algorithmic-problem-solving-codechef.jpg"),
  },
  {
    name: "Design and Analysis of Algorithms",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Algorithms",
    pdf: certificatePdf("design-analysis-algorithms-codechef.pdf"),
    preview: certificatePreview("design-analysis-algorithms-codechef.jpg"),
  },
  {
    name: "Full Stack Development - Front End",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Web Development",
    pdf: certificatePdf("frontend-development-codechef.pdf"),
    preview: certificatePreview("frontend-development-codechef.jpg"),
  },
  {
    name: "Object Oriented Programming Through Java",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Java",
    pdf: certificatePdf("oops-java-codechef.pdf"),
    preview: certificatePreview("oops-java-codechef.jpg"),
  },
  {
    name: "Programming Through Python",
    issuer: "CodeChef",
    category: "Programming",
    tag: "Python",
    pdf: certificatePdf("programming-python-codechef.pdf"),
    preview: certificatePreview("programming-python-codechef.jpg"),
  },
  {
    name: "Exploratory Data Analysis",
    issuer: "FutureSkills Prime / Nasscom",
    category: "AI & Data",
    tag: "Data Analytics",
    pdf: certificatePdf("exploratory-data-analysis-futureskills.pdf"),
    preview: certificatePreview("exploratory-data-analysis-futureskills.jpg"),
  },
  {
    name: "Acquiring Data",
    issuer: "FutureSkills Prime / Nasscom",
    category: "AI & Data",
    tag: "Data Analytics",
    pdf: certificatePdf("acquiring-data-futureskills.pdf"),
    preview: certificatePreview("acquiring-data-futureskills.jpg"),
  },
  {
    name: "Social Internship Programme",
    issuer: "Sreenidhi University",
    category: "Academic & Community",
    tag: "Social Impact",
    pdf: null,
    preview: null,
  },
];

const filters = [
  "All",
  "Programming",
  "AI & Data",
  "Academic & Community",
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    description: "Building strong foundations in programming.",
    skills: ["C", "Java", "Python", "JavaScript"],
  },
  {
    number: "02",
    title: "Web Technologies",
    description: "Exploring modern web development.",
    skills: ["HTML", "CSS", "JavaScript", "React (Learning)"],
  },
  {
    number: "03",
    title: "AI & Productivity",
    description: "Using AI thoughtfully to improve how I work.",
    skills: [
      "Prompt Design",
      "AI Tool Exploration",
      "AI-Assisted Research",
      "Information Synthesis",
    ],
  },
  {
    number: "04",
    title: "Professional Skills",
    description: "Skills developed through academic and team experiences.",
    skills: [
      "Problem Solving",
      "Team Collaboration",
      "Communication",
      "Presentation",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "Personal Portfolio",
    type: "CURRENT BUILD",
    description:
      "A personal digital space built with React, JavaScript and CSS to showcase my learning journey, skills and experiences.",
    tags: ["React", "JavaScript", "CSS"],
    status: "Building",
    link: "#contact",
  },
  {
    number: "02",
    title: "Academic Experiments",
    type: "LEARNING PROJECTS",
    description:
      "A collection of coursework-based programming projects and experiments. Focused on applying concepts and gradually improving implementation.",
    tags: ["C", "Python", "Java"],
    status: "Evolving",
    link: "https://github.com/omkarjayaswaroop",
  },
  {
    number: "03",
    title: "Prompt Exploration",
    type: "ONGOING EXPLORATION",
    description:
      "Experimenting with structured prompts and AI tools to improve research, problem-solving, productivity and creative workflows.",
    tags: ["Prompt Design", "AI Tools"],
    status: "Ongoing",
    link: "#contact",
  },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));

  const handleScroll = () => {
    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

    setScrollProgress(progress);
    setShowBackToTop(scrollTop > 500);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll);

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
  };
}, [activeFilter]);

  const filteredCertificates =
    activeFilter === "All"
      ? certificates
      : certificates.filter(
          (certificate) => certificate.category === activeFilter
        );

  const closeMenu = () => setMenuOpen(false);

  const handleContact = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:omkar.jaya.swaroop.123@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">
      <div
  className="scroll-progress"
  style={{ width: `${scrollProgress}%` }}
/>

      {/* NAVIGATION */}

      <nav className="navbar">

        <a href="#home" className="logo" onClick={closeMenu}>
          OJS<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

          {["Home", "About", "Skills", "Work", "Certificates", "Contact"].map(
            (item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                >
                  {item}
                </a>
              </li>
            )
          )}

        </ul>

        <a href="#contact" className="nav-cta">
          Let's Connect <span>↗</span>
        </a>

      </nav>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-grid"></div>

        <div className="hero-content reveal">

          <div className="availability">
            <span className="status-dot"></span>
            ENGINEERING STUDENT · AI & ML ENTHUSIAST
          </div>

          <p className="hero-intro">
            HELLO, I'M
          </p>

          <h1>
            Omkar Jaya
            <br />
            <span>Swaroop.</span>
          </h1>

          <h2>
            Curious Mind. <span>Creative Thinker.</span>
            <br />
            Future Software Developer.
          </h2>

          <p className="hero-description">
            I enjoy exploring technology, experimenting with AI,
            and turning curiosity into something meaningful.
            Currently building my foundations in programming,
            web development and intelligent systems.
          </p>

          <div className="hero-buttons">

            <a href="#work" className="primary-btn">
              Explore My Work <span>↗</span>
            </a>

            <a href="#about" className="secondary-btn">
              Discover My Story <span>↓</span>
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/omkarjayaswaroop"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/omkar-jaya-swaroop-r-15944b384"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:omkar.jaya.swaroop.123@gmail.com">
              Email ↗
            </a>

          </div>

        </div>


        {/* HERO VISUAL */}

        <div className="hero-visual reveal">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="hero-glow"></div>

          <div className="monogram-card">

            <div className="monogram-top">
              <span>PERSONAL IDENTITY</span>
              <span className="live-dot"></span>
            </div>

            <div className="monogram">
              O<span>J</span>S
            </div>

            <div className="monogram-line"></div>

            <p>
              BUILDING IDEAS
              <br />
              INTO EXPERIENCES.
            </p>

            <div className="monogram-bottom">
              <span>HYDERABAD, INDIA</span>
              <span>CSE • AIML</span>
            </div>

          </div>

          <div className="floating-badge badge-one">
            <span>✳</span> AI & TECHNOLOGY
          </div>

          <div className="floating-badge badge-two">
            {"{ "} CODE WITH CURIOSITY {" }"}
          </div>

        </div>


        <div className="scroll-indicator">
          SCROLL TO EXPLORE <span>↓</span>
        </div>

        <div className="hero-index">
          01 / 06
        </div>

      </section>


      {/* QUICK STATS */}

      <section className="stats-strip">

        <div>
          <h3>02</h3>
          <p>YEAR OF B.TECH</p>
        </div>

        <div>
          <h3>15</h3>
          <p>LEARNING CREDENTIALS</p>
        </div>

        <div>
          <h3>02</h3>
          <p>HACKATHON EXPERIENCES</p>
        </div>

        <div>
          <h3>∞</h3>
          <p>CURIOSITY TO LEARN</p>
        </div>

      </section>


      {/* ABOUT SECTION */}

      <section className="section about-section" id="about">

        <div className="section-heading reveal">

          <span className="section-label">01 — GET TO KNOW ME</span>

          <h2>
            More than just
            <br />
            <span>a student.</span>
          </h2>

        </div>

        <div className="about-layout">

          <div className="about-main reveal">

            <p className="about-highlight">
              I'm <span>R. Omkar Jaya Swaroop</span>, a Computer Science
              Engineering student specializing in Artificial Intelligence
              and Machine Learning at Sreenidhi University.
            </p>

            <p>
              Currently in my second year, I'm exploring the world of
              technology one concept at a time. From programming
              fundamentals to artificial intelligence, I enjoy understanding
              how things work and discovering ways to make them better.
            </p>

            <p>
              I'm particularly interested in prompt design, AI-assisted
              workflows and the intersection of creativity and technology.
              I believe that asking better questions is just as important
              as finding better answers.
            </p>

            <p>
              I'm not here to pretend I know everything. I'm here to
              learn, experiment, build and get better every day.
            </p>

          </div>

          <div className="about-side reveal">

            <div className="info-card">

              <span className="info-number">01</span>

              <p>EDUCATION</p>

              <h3>Sreenidhi University</h3>

              <span>CSE — Artificial Intelligence & Machine Learning</span>

              <div className="info-divider"></div>

              <p>CURRENT STATUS</p>

              <h3>Second Year</h3>

              <span>Bachelor of Technology</span>

            </div>

            <div className="quote-card">

              <span>“</span>

              <p>
                Stay curious. Keep building. Never stop becoming.
              </p>

              <small>— PERSONAL PHILOSOPHY</small>

            </div>

          </div>

        </div>

      </section>


      {/* SKILLS SECTION */}

      <section className="section skills-section" id="skills">

        <div className="section-heading reveal">

          <span className="section-label">02 — WHAT I BRING</span>

          <h2>
            Skills & <span>Capabilities.</span>
          </h2>

          <p>
            A growing toolkit, built through curiosity, practice
            and continuous learning.
          </p>

        </div>

        <div className="skills-grid">

          {skillGroups.map((group) => (

            <article className="skill-card reveal" key={group.number}>

              <div className="skill-card-top">

                <span>{group.number}</span>
                <span className="skill-symbol">✳</span>

              </div>

              <h3>{group.title}</h3>

              <p>{group.description}</p>

              <div className="skill-tags">

                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}

              </div>

            </article>

          ))}

        </div>

        <p className="skills-note">
          * Programming languages are currently at foundational level.
          React and web technologies are part of my ongoing learning journey.
        </p>

      </section>


      {/* PROJECTS SECTION */}

      <section className="section work-section" id="work">

        <div className="section-heading reveal">

          <span className="section-label">03 — WHAT I'M EXPLORING</span>

          <h2>
            Ideas into <span>Experiences.</span>
          </h2>

          <p>
            A look at what I'm building, practising and exploring.
          </p>

        </div>

        <div className="projects-grid">

          {projects.map((project) => (

            <article className="project-card reveal" key={project.number}>

              <div className="project-top">

                <span>PROJECT / {project.number}</span>

                <span className="project-arrow">↗</span>

              </div>

              <span className="project-type">{project.type}</span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">

                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}

              </div>

              <div className="project-bottom">

                <span>
                  <span className="status-dot"></span>
                  {project.status}
                </span>

                <a
                  href={project.link}
                  target={project.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    project.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  Explore <span>↗</span>
                </a>

              </div>

            </article>

          ))}

        </div>

        <div className="github-banner reveal">

          <div>
            <span className="section-label">MORE TO EXPLORE</span>
            <h3>There's more on GitHub.</h3>
            <p>Follow my learning journey and future projects.</p>
          </div>

          <a
            href="https://github.com/omkarjayaswaroop"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-btn"
          >
            Visit GitHub ↗
          </a>

        </div>

      </section>


      {/* CERTIFICATES SECTION */}

      <section className="section certificates-section" id="certificates">

        <div className="section-heading reveal">

          <span className="section-label">04 — LEARNING NEVER STOPS</span>

          <h2>
            Credentials & <span>Milestones.</span>
          </h2>

          <p>
            Every certificate represents a concept explored,
            a skill practised or an experience gained.
          </p>

        </div>

        <div className="certificate-summary reveal">

          <div>
            <h3>15<span>+</span></h3>
            <p>CERTIFICATES & CREDENTIALS</p>
          </div>

          <p>
            A growing collection of academic, technical and
            professional learning experiences.
          </p>

        </div>


        <div className="filter-buttons reveal">

          {filters.map((filter) => (

            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              {activeFilter === filter && <span> ↗</span>}
            </button>

          ))}

        </div>


        <div className="certificates-grid">

  {filteredCertificates.map((certificate, index) => {

    const CardTag = certificate.pdf ? "a" : "article";

    return (

      <CardTag
        key={certificate.name}
        className={`certificate-card reveal ${
          certificate.pdf
            ? "certificate-clickable"
            : "certificate-pending"
        }`}
        {...(
          certificate.pdf
            ? {
                href: certificate.pdf,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {}
        )}
      >

        <div className="certificate-icon">
          ✦
        </div>

        <span className="certificate-number">
          {(index + 1).toString().padStart(2, "0")}
        </span>

        <span className="certificate-tag">
          {certificate.tag}
        </span>

        <h3>{certificate.name}</h3>

        <p>{certificate.issuer}</p>

        <div className="certificate-footer">
          <span>
            {certificate.pdf
              ? "HOVER TO PREVIEW · CLICK TO OPEN"
              : "CERTIFICATE FILE NOT ADDED"}
          </span>

          <span>↗</span>
        </div>

        {certificate.preview && (
          <img
            className="certificate-preview"
            src={certificate.preview}
            alt={`${certificate.name} certificate preview`}
            loading="lazy"
          />
        )}

      </CardTag>

    );

  })}

</div>

      </section>


      {/* HACKATHON SECTION */}

      <section className="section experience-section" id="experience">

        <div className="section-heading reveal">

          <span className="section-label">05 — BEYOND THE CLASSROOM</span>

          <h2>
            Learning through
            <br />
            <span>Experience.</span>
          </h2>

        </div>

        <div className="experience-grid">

          <article className="experience-card reveal">

            <span className="experience-icon">⚡</span>

            <span className="experience-label">HACKATHON PARTICIPATION</span>

            <h3>Smart India Hackathon</h3>

            <p>
              Participated in SIH, gaining exposure to the
              collaborative and problem-solving environment
              of hackathons.
            </p>

          </article>

          <article className="experience-card reveal">

            <span className="experience-icon">✳</span>

            <span className="experience-label">HACKATHON PARTICIPATION</span>

            <h3>OdooXGCET Hackathon</h3>

            <p>
              Participated in a hackathon experience that
              encouraged exploration, teamwork and practical
              exposure to technology.
            </p>

          </article>

          <article className="experience-card reveal">

            <span className="experience-icon">⌂</span>

            <span className="experience-label">SOCIAL INTERNSHIP</span>

            <h3>Social Internship Programme</h3>

            <p>
              Participated in Sreenidhi University's SIP,
              contributing to learning sessions on technology,
              PowerPoint, social awareness and life skills.
            </p>

          </article>

        </div>

      </section>


      {/* PERSONAL INTERESTS */}

      <section className="section interests-section" id="interests">

        <div className="section-heading reveal">

          <span className="section-label">06 — OUTSIDE THE CODE</span>

          <h2>
            A little more
            <br />
            <span>about me.</span>
          </h2>

        </div>

        <div className="interests-layout">

          <div className="reading-card reveal">

            <div className="reading-header">
              <span>THE READING CORNER</span>
              <span>✧ 001</span>
            </div>

            <h3>
              Feeding curiosity,
              <br />
              one chapter at a time.
            </h3>

            <p>
              I enjoy books that challenge perspectives,
              simplify life and make me think differently.
            </p>

            <div className="book-list">

              <div>
                <span>01</span>
                <p>Atomic Habits</p>
                <small>COMPLETED</small>
              </div>

              <div>
                <span>02</span>
                <p>The Psychology of Money</p>
                <small>ALMOST FINISHED</small>
              </div>

              <div>
                <span>03</span>
                <p>Ikigai</p>
                <small>EXPLORING</small>
              </div>

              <div>
                <span>04</span>
                <p>The Subtle Art of Not Giving a F*ck</p>
                <small>EXPLORING</small>
              </div>

            </div>

          </div>

          <div className="interests-right">

            <article className="interest-mini reveal">

              <span>🎮</span>

              <div>
                <h3>Gaming</h3>
                <p>
                  A little competition, strategy and entertainment
                  outside academics.
                </p>
              </div>

            </article>

            <article className="interest-mini reveal">

              <span>🏆</span>

              <div>
                <h3>Sports</h3>
                <p>
                  Enjoying the energy of sports, competition
                  and staying active.
                </p>
              </div>

            </article>

            <article className="interest-mini reveal">

              <span>🧠</span>

              <div>
                <h3>Curiosity</h3>
                <p>
                  Exploring new ideas, tools and ways of
                  looking at the world.
                </p>
              </div>

            </article>

          </div>

        </div>

      </section>


      {/* CONTACT SECTION */}

      <section className="section contact-section" id="contact">

        <div className="contact-glow"></div>

        <div className="section-heading reveal">

          <span className="section-label">07 — LET'S CONNECT</span>

          <h2>
            Have an idea?
            <br />
            <span>Let's make it happen.</span>
          </h2>

          <p>
            Interested in technology, collaboration or simply
            exchanging ideas? My inbox is open.
          </p>

        </div>

        <div className="contact-layout">

          <div className="contact-details reveal">

            <div className="contact-item">

              <span>EMAIL</span>

              <a href="mailto:omkar.jaya.swaroop.123@gmail.com">
                omkar.jaya.swaroop.123@gmail.com ↗
              </a>

            </div>

            <div className="contact-item">

              <span>GITHUB</span>

              <a
                href="https://github.com/omkarjayaswaroop"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/omkarjayaswaroop ↗
              </a>

            </div>

            <div className="contact-item">

              <span>LINKEDIN</span>

              <a
                href="https://www.linkedin.com/in/omkar-jaya-swaroop-r-15944b384"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn ↗
              </a>

            </div>

          </div>


          <form
            className="contact-form reveal"
            onSubmit={handleContact}
          >

            <label htmlFor="name">YOUR NAME</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">YOUR EMAIL</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="message">YOUR MESSAGE</label>

            <textarea
              id="message"
              name="message"
              placeholder="Let's talk about something interesting..."
              rows="5"
              required
            ></textarea>

            <button type="submit" className="primary-btn">
              Send Message ↗
            </button>

          </form>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          OJS<span>.</span>
        </a>

        <p>
          Designed with curiosity. Built with code.
        </p>

        <div className="footer-right">

          <span>© {new Date().getFullYear()} OJS</span>

          <a href="#home">
            BACK TO TOP ↑
          </a>

        </div>

      </footer>
      {showBackToTop && (
  <a
    href="#home"
    className="back-to-top"
    aria-label="Back to top"
  >
    ↑
  </a>
)}

    </div>
  );
}

export default App;