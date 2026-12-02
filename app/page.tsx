const projects = [
  {
    number: "01",
    name: "Spotify Weather",
    category: "API integration",
    description:
      "A city-based playlist finder that pairs local weather with music recommendations using Spotify and OpenWeather APIs.",
    technologies: ["JavaScript", "Spotify API", "OpenWeather API"],
    href: "https://github.com/Patrickgp/Spotify-Weather-App",
    visual: "weather",
  },
  {
    number: "02",
    name: "Collective Reaction",
    category: "Backend development",
    description:
      "The API foundation for a social network, built with MongoDB and Mongoose to organize users, thoughts, and reactions.",
    technologies: ["JavaScript", "Node.js", "MongoDB"],
    href: "https://github.com/Patrickgp/Collective-Reaction",
    visual: "network",
  },
  {
    number: "03",
    name: "Video Game",
    category: "Interactive experience",
    description:
      "A side-scrolling survival game with a social layer for sharing and commenting with friends.",
    technologies: ["JavaScript", "Game development"],
    href: "https://github.com/Patrickgp/video-game",
    visual: "game",
  },
];

const skills = ["JavaScript", "React", "Angular", "Node.js"];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Patrick Poopathi, home">
          <span className="wordmark-icon">P</span>
          <span>Patrick Poopathi</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Full-stack developer <span className="eyebrow-divider">/</span>{" "}
              Indianapolis, IN
            </p>
            <h1 id="hero-title">
              I build digital
              <br />
              things that <span className="accent-text">make sense.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Patrick, a full-stack developer who enjoys turning
              challenging ideas into clear, useful web experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="mailto:patrickgpoopathi@gmail.com">
                Let&apos;s talk <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="hero-art" aria-label="A snapshot of my approach">
            <div className="art-topline">
              <span>GOOD WORK, BUILT WITH INTENTION</span>
              <span aria-hidden="true">✳</span>
            </div>
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="art-center" aria-hidden="true">
              <span className="art-center-label">IDEA</span>
              <span className="art-center-mark">P.</span>
              <span className="art-center-label">INTO IMPACT</span>
            </div>
            <div className="art-note">
              <span className="art-note-line" />
              <span>Curiosity in. Good solutions out.</span>
            </div>
            <span className="art-index" aria-hidden="true">
              IN / 01
            </span>
          </aside>
        </section>

        <div className="skills-strip" aria-label="Technologies">
          <div className="skills-inner page-width">
            <span className="skills-label">TOOLS I WORK WITH</span>
            <div className="skills-list">
              {skills.map((skill) => (
                <span className="skill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <section className="work-section page-width" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">SELECTED WORK</p>
              <h2>Built to be useful.</h2>
            </div>
            <p className="section-intro">
              A few projects that show how I think across interfaces, APIs, and
              the details in between.
            </p>
          </div>

          <aside className="contribution-note" aria-label="GitHub contribution activity">
            <div className="contribution-stat">
              <span className="contribution-number">5,142</span>
              <span className="contribution-period">
                GitHub contributions
                <br />
                in the past year
              </span>
            </div>
            <p>
              Much of my professional work lives in private repositories, so
              these public projects are only a sample. My GitHub activity
              reflects the wider body of work without exposing private code.
            </p>
            <div className="contribution-source">
              <a
                className="project-link"
                href="https://github.com/Patrickgp"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub activity <span aria-hidden="true">↗</span>
              </a>
              <span>Profile snapshot · Dec 2026</span>
            </div>
          </aside>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div
                  className={`project-visual project-visual-${project.visual}`}
                  aria-hidden="true"
                >
                  {project.visual === "weather" && (
                    <div className="weather-preview">
                      <div className="preview-label">YOUR DAY, IN SOUND</div>
                      <div className="weather-main">
                        <span className="sun-shape" />
                        <span className="weather-temp">72°</span>
                      </div>
                      <div className="weather-caption">A little sunshine</div>
                      <div className="playlist-chip">
                        <span className="play-mark">▶</span>
                        <span>Golden hour mix</span>
                        <span>04:18</span>
                      </div>
                    </div>
                  )}
                  {project.visual === "network" && (
                    <div className="network-preview">
                      <span className="network-line line-one" />
                      <span className="network-line line-two" />
                      <span className="network-line line-three" />
                      <span className="network-node node-one">P</span>
                      <span className="network-node node-two">R</span>
                      <span className="network-node node-three">C</span>
                      <span className="network-node node-four">+</span>
                      <span className="network-caption">People, connected.</span>
                    </div>
                  )}
                  {project.visual === "game" && (
                    <div className="game-preview">
                      <div className="game-sun" />
                      <div className="game-moon" />
                      <div className="game-hill hill-back" />
                      <div className="game-hill hill-front" />
                      <div className="game-player" />
                      <div className="game-ground" />
                      <span className="game-caption">KEEP MOVING →</span>
                    </div>
                  )}
                </div>

                <div className="project-details">
                  <div className="project-meta">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <ul className="tag-list" aria-label="Technologies used">
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <a
                      className="project-link"
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      View project <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a
            className="all-work-link"
            href="https://github.com/Patrickgp?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            More on GitHub <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="about-section" id="about">
          <div className="about-inner page-width">
            <div className="about-heading">
              <p className="eyebrow section-eyebrow">A LITTLE ABOUT ME</p>
              <h2>Thoughtful by nature. Curious by default.</h2>
            </div>
            <div className="about-copy">
              <p>
                I&apos;m a full-stack developer based in Indianapolis. I care
                about creative problem-solving, learning as I go, and making
                technology feel a little more human.
              </p>
              <p>
                My work spans JavaScript, React, Angular, and Node.js. I like
                bringing the pieces together—from the first sketch of an idea
                through the logic and details that make it work.
              </p>
              <a
                className="text-link about-link"
                href="https://github.com/Patrickgp"
                target="_blank"
                rel="noreferrer"
              >
                A bit more on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section page-width" id="contact">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
              <h2>Let&apos;s make it make sense.</h2>
              <p>
                Have a project, an opportunity, or an interesting problem?
                I&apos;d love to hear about it.
              </p>
            </div>
            <a
              className="button button-light"
              href="mailto:patrickgpoopathi@gmail.com"
            >
              Say hello <span aria-hidden="true">↗</span>
            </a>
            <span className="contact-decoration" aria-hidden="true">
              ✳
            </span>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <span>Patrick Poopathi · Full-stack developer</span>
        <div className="footer-links">
          <a href="https://github.com/Patrickgp" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/patrick-poopathi/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:patrickgpoopathi@gmail.com">Email</a>
        </div>
        <a className="back-to-top" href="#top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
