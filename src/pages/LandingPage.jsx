
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  GraduationCap,
  Lightbulb,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "../styles/landing-page.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
];

const steps = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Create your profile",
    description:
      "Introduce yourself, add your academic background, and share the skills you can teach and want to learn.",
    tag: "START WITH YOU",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover your match",
    description:
      "Explore students whose teaching skills and learning interests complement your own.",
    tag: "FIND YOUR PEOPLE",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Connect and learn",
    description:
      "Send a message, exchange ideas, and help each other make progress.",
    tag: "GROW TOGETHER",
  },
];

const features = [
  {
    number: "01",
    icon: Users,
    tag: "SKILL MATCHING",
    title: "Find the right learning partner.",
    description:
      "Discover students who can teach what you want to learn and who want to learn what you know.",
    color: "feature-sage",
    label: "MEANINGFUL CONNECTIONS",
  },
  {
    number: "02",
    icon: Lightbulb,
    tag: "HELP REQUESTS",
    title: "Ask questions. Share knowledge.",
    description:
      "Post the topics you need help with and connect with students who can share their knowledge.",
    color: "feature-cream",
    label: "LEARNING GOES BOTH WAYS",
  },
  {
    number: "03",
    icon: MessageCircle,
    tag: "PRIVATE MESSAGING",
    title: "Turn introductions into conversations.",
    description:
      "Talk directly with other students, discuss ideas, and make learning more collaborative.",
    color: "feature-lime",
    label: "LEARN THROUGH CONNECTION",
  },
];

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "footer-brand" : ""}`} href="#home">
      <span className="brand-icon">
        <GraduationCap size={23} strokeWidth={1.8} />
      </span>
      <span className="brand-name">
        skill<span>loop</span>
      </span>
    </a>
  );
}

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <Brand />

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}

          <div className="nav-actions">
            <a className="nav-login" href="/login" onClick={closeMenu}>
              Log in
            </a>
            <a
              className="button button-dark nav-signup"
              href="/register"
              onClick={closeMenu}
            >
              Get started <ArrowUpRight size={16} />
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              A STUDENT-POWERED LEARNING COMMUNITY
            </div>

            <h1>
              Your knowledge
              <br />
              has <em>power.</em>
              <br />
              Pass it on<span className="hero-period">.</span>
            </h1>

            <p className="hero-description">
              Learn from students who know what you want to learn. Share what
              you know with someone who needs it. SkillLoop brings students
              together through the power of shared knowledge.
            </p>

            <div className="hero-actions">
              <a href="/register" className="button button-dark">
                Find your learning partner
                <ArrowUpRight size={17} />
              </a>
              <a href="#how-it-works" className="button button-outline">
                Explore how it works
                <ArrowDown size={15} />
              </a>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <Users size={19} />
              </div>
              <p>
                Built around students.
                <strong> Better through sharing.</strong>
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-label">
              <span>THE POWER OF PEER LEARNING</span>
              <Sparkles size={17} />
            </div>

            <div className="learning-board">
              <div className="board-heading">
                <div>
                  <span className="board-overline">YOUR LEARNING SPACE</span>
                  <h3>Knowledge connects us.</h3>
                </div>
                <span className="board-status">
                  <span /> ACTIVE
                </span>
              </div>

              <div className="board-illustration">
                <div className="illustration-grid" />
                <div className="illustration-orbit orbit-a" />
                <div className="illustration-orbit orbit-b" />
                <div className="illustration-sun" />

                <div className="academic-symbol symbol-book">
                  <BookOpen size={24} />
                </div>
                <div className="academic-symbol symbol-code">
                  <Code2 size={24} />
                </div>
                <div className="academic-symbol symbol-light">
                  <Lightbulb size={23} />
                </div>

                <div className="learning-people">
                  <div className="person person-left">
                    <div className="person-hair hair-left" />
                    <div className="person-face face-left" />
                    <div className="person-body body-left" />
                  </div>
                  <div className="person person-right">
                    <div className="person-hair hair-right" />
                    <div className="person-face face-right" />
                    <div className="person-body body-right" />
                  </div>
                </div>

                <div className="illustration-desk">
                  <span />
                </div>

                <div className="board-note note-one">
                  <span className="note-icon">
                    <BookOpen size={15} />
                  </span>
                  <span>
                    <strong>Share your skills</strong>
                    <small>Everyone knows something</small>
                  </span>
                </div>

                <div className="board-note note-two">
                  <span className="note-icon note-icon-dark">
                    <Users size={15} />
                  </span>
                  <span>
                    <strong>Find your match</strong>
                    <small>Learn from each other</small>
                  </span>
                </div>
              </div>

              <div className="board-bottom">
                <span>LEARN</span>
                <ArrowRight size={14} />
                <span>SHARE</span>
                <ArrowRight size={14} />
                <span>GROW</span>
              </div>
            </div>

            <div className="floating-skill-card">
              <span className="floating-card-icon">
                <Code2 size={18} />
              </span>
              <div>
                <strong>JavaScript</strong>
                <small>A skill worth sharing</small>
              </div>
              <CheckCircle2 size={17} />
            </div>

            <div className="hero-decoration hero-decoration-one" />
            <div className="hero-decoration hero-decoration-two" />
          </div>

          <div className="hero-bottom-label">
            <span>EVERY STUDENT HAS SOMETHING TO SHARE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-pad" id="about">
          <div className="section-kicker">
            <span>01</span>
            <span className="kicker-line" />
            THE IDEA BEHIND SKILLLOOP
          </div>

          <div className="about-grid">
            <div className="about-heading">
              <p className="eyebrow">LEARNING IS BETTER TOGETHER</p>
              <h2>
                Not just
                <br />
                what you learn.
                <br />
                <em>Who you learn with.</em>
              </h2>
            </div>

            <div className="about-copy">
              <p className="about-lead">
                Imagine a campus where every student can be both a learner
                and a teacher.
              </p>
              <p>
                SkillLoop is a peer-to-peer learning platform designed to
                connect students through their skills and interests. Whether
                you need help with a subject or have knowledge to share, you
                can find someone whose learning journey complements yours.
              </p>
              <a href="#features" className="inline-link">
                Discover the platform <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="about-highlight">
            <div className="highlight-symbol">
              <Sparkles size={27} />
            </div>
            <div>
              <span>THE SKILLLOOP IDEA</span>
              <p>
                You don't have to know everything.
                <strong> You just need something worth sharing.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* ACADEMIC STRIP */}
        <section className="academic-section section-pad">
          <div className="academic-heading">
            <span className="academic-line" />
            <span>LEARNING HAS NO ONE-WAY STREET</span>
            <span className="academic-line" />
          </div>

          <div className="academic-grid">
            <div className="academic-item">
              <BookOpen size={24} />
              <div>
                <strong>Learn</strong>
                <span>Explore new knowledge</span>
              </div>
            </div>
            <div className="academic-item">
              <Lightbulb size={24} />
              <div>
                <strong>Teach</strong>
                <span>Share what you know</span>
              </div>
            </div>
            <div className="academic-item">
              <Users size={24} />
              <div>
                <strong>Connect</strong>
                <span>Meet fellow learners</span>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="steps-section section-pad" id="how-it-works">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
              <h2>
                Three simple steps.
                <br />
                <em>Endless possibilities.</em>
              </h2>
            </div>
            <p className="section-side-copy">
              Start with what you know, discover what you need, and connect
              with students who can help you move forward.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="step-card" key={step.number}>
                  <div className="step-card-top">
                    <span className="step-number">{step.number}</span>
                    <span className="step-icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                  </div>
                  <span className="step-tag">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="step-bottom-line" />
                </article>
              );
            })}
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section section-pad" id="features">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHAT MAKES SKILLLOOP DIFFERENT</p>
              <h2>
                Your learning.
                <br />
                <em>Your community.</em>
              </h2>
            </div>
            <p className="section-side-copy">
              A space designed to make student-to-student learning easier,
              more accessible, and more connected.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className={`feature-card ${feature.color}`}
                  key={feature.number}
                >
                  <div className="feature-top">
                    <span>{feature.number} / 03</span>
                    <ArrowUpRight size={20} />
                  </div>

                  <div className="feature-icon">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <span className="feature-tag">{feature.tag}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <div className="feature-footer">
                    <span>{feature.label}</span>
                    <Check size={15} />
                  </div>

                  <div className="feature-decoration">
                    <Icon size={100} strokeWidth={0.8} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote-section">
          <div className="quote-inner">
            <span className="quote-mark">“</span>
            <p className="eyebrow">A THOUGHT WORTH SHARING</p>
            <blockquote>
              Knowledge grows
              <br />
              when it is <em>shared.</em>
            </blockquote>
            <div className="quote-bottom">
              <span />
              THE SKILLLOOP PHILOSOPHY
              <span />
            </div>
          </div>
          <div className="quote-orbit orbit-one" />
          <div className="quote-orbit orbit-two" />
        </section>

        {/* JOIN */}
        <section className="join-section section-pad" id="join">
          <div className="join-card">
            <div className="join-content">
              <p className="eyebrow">YOUR LEARNING COMMUNITY AWAITS</p>
              <h2>
                Bring your
                <br />
                skills. Find your
                <br />
                <em>people.</em>
              </h2>
              <p>
                Your next learning partner could be one conversation away.
                Create your profile and start connecting.
              </p>
              <a href="/register" className="button button-light">
                Join SkillLoop <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="join-visual">
              <div className="join-circle join-circle-one" />
              <div className="join-circle join-circle-two" />
              <div className="join-icon">
                <GraduationCap size={65} strokeWidth={1.2} />
              </div>
              <span className="join-word">LEARN</span>
              <span className="join-word join-word-accent">TOGETHER.</span>
              <CheckCircle2 className="join-check" size={25} />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <Brand footer />
            <p className="footer-tagline">
              Learn together. Grow together.
            </p>
          </div>

          <div className="footer-links">
            <div>
              <span>EXPLORE</span>
              <a href="#about">About SkillLoop</a>
              <a href="#how-it-works">How it works</a>
              <a href="#features">Features</a>
            </div>
            <div>
              <span>GET STARTED</span>
              <a href="/register">Create an account</a>
              <a href="/login">Log in</a>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SkillLoop. All rights reserved.
          </span>
          <span>MADE FOR STUDENTS, BY STUDENTS.</span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
