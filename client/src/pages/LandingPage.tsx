// LandingPage.tsx
import { useNavigate } from "react-router-dom";
import "../styles/landingpage.css";

const SKILLS = [
  { label: "React",      tag: "Frontend" },
  { label: "JavaScript", tag: "Language" },
  { label: "TypeScript", tag: "Language" },
  { label: "Python",     tag: "Language" },
  { label: "Java",       tag: "Language" },
  { label: "C++",        tag: "Language" },
  { label: "FastAPI",    tag: "Backend"  },
  { label: "SQLAlchemy", tag: "ORM" },
  { label: "PostgreSQL", tag: "Database" },
  { label: "MongoDB",     tag: "Database"   },
  { label: "Google Cloud",tag: "Cloud Computing"   },
  { label: "Docker",     tag: "DevOps"   },
  { label: "Git",        tag: "Tooling"  },
  { label: "Oracle Fusion", tag: "Enterprise Software"  },
  { label: "WebGL2",     tag: "Graphics"  },
  { label: "Project Management", tag: "Soft Skill"  },
  { label: "Buisness Financials", tag: "Soft Skill"  },
];

const PROJECTS = [
  {
    name: "PyBoard",
    desc: "A Trello-inspired project management app. This is an in progress system updating a similar system built for a university project.",
    stack: ["React","TypeScript", "Python", "FastAPI", "PostgreSQL", "Docker"],
    featured: true,
    path: "/pyboard"
  },

    {
    name: "Fluid Ball",
    desc: "Simple WebGL2 interactive particle simulation using React and TypeScript with sliders for adjusting parameters.",
    stack: ["React", "TypeScript", "WebGL2"],
    featured: true,
    path: "/fluidball"
  }
];

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="lp-root">

      <section className="lp-hero">
        <p className="lp-eyebrow">Hi, I'm</p>
        <h1>Eric Stout</h1>
        <p className="lp-role">Full-Stack Developer · CS Student at ECU · Project Assistant with Terracon Consultants, Inc</p>
        <div className="lp-hero-actions">
          <a href="#projects" className="lp-btn lp-btn-ghost">See Projects</a>
        </div>
      </section>

      <section className="lp-section" id="about">
        <h2>About</h2>
          <p>
            As a Project Assistant at Terracon Consultants and a full-time Master of Science in Computer Science student at East Carolina University, 
            I combine hands-on experience in project operations with advanced training in Software Engineering and Intelligent Systems.
          </p>
          <p>
            In my current role at Terracon, I support project managers and other teams in a fast-paced environment, verifying client records, assisting with 
            invoice preparation, learning internal systems, and training colleagues to streamline daily workflows. Working closely with internal systems and 
            operational bottlenecks has given me a strong appreciation for how well-designed software and data workflows drive project success.
          </p>
          <p>
            Through my graduate studies (having earned my Graduate Certificate in Intelligent Systems and currently completing my Software Engineering certificate), 
            I specialize in designing and building modern, database-driven web applications using React alongside strong foundations in backend logic, algorithms, 
            and software architecture.
          </p>
          <p>
            Core Technical & Operational Strengths:
            <ul>
              <li>Full-Stack Web & Application Development: React, modern front-end frameworks, end-to-end testing, backend logic, and database management</li>
              <li>Computer Science Foundations: Multi-language programming, software architecture, algorithms, and intelligent systems</li>
              <li>Engineering & Operations: Technical documentation, Agile/collaborative workflows, system troubleshooting, and cross-team training</li>
            </ul>
          </p>
        <p>
          I am passionate about using my previous experiences from academic training and professional experience to solve operational problems, 
          contribute ideas to streamline system operations, and continue developing full-stack and intelligent systems projects.
        </p>
      </section>

      <section className="lp-section lp-alt" id="skills">
        <h2>Skills</h2>
        <div className="lp-skills">
          {SKILLS.map(({ label, tag }) => (
            <div className="lp-chip" key={label}>
              <span>{label}</span>
              <span className="lp-chip-tag">{tag}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section" id="projects">
        <h2>Projects</h2>
        <div className="lp-projects">
          {PROJECTS.map(({ name, desc, stack, featured, path }) => (
            <div className={`lp-card ${featured ? "lp-card-featured" : ""}`} key={name}>
              <div className="lp-card-top">
                {featured && <span className="lp-badge">Featured</span>}
              </div>
              <h3>{name}</h3>
              <p>{desc}</p>
              <div className="lp-stack">
                {stack.map(s => <span key={s}>{s}</span>)}
              </div>
              {featured && <button onClick={() => navigate(path)} className="lp-btn lp-btn-sm">Launch →</button>}
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section lp-alt" id="contact">
        <h2>Contact</h2>
        <p>Open employment opportunities. please reach out to me by email for a quick response.</p>
        <div className="lp-contact">
          <a href="mailto:you@email.com">eric.stout15@gmail.com</a>
          <a href="https://github.com/EMS0515" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/ericstout2003/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="/resume">Resume</a>        
          </div>
      </section>

    </div>
  );
};
