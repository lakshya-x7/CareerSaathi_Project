import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AIAvatar from "./components/AIAvatar";
import "./App.css";
function Home() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeCareer, setActiveCareer] = useState(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const careerCategories = [
    {
      icon: "💻",
      title: "Technology",
      text: "Software, AI, Cybersecurity, Cloud and Data careers.",
      gradient: "linear-gradient(135deg,#5b5cf6,#8b5cf6)",
      careers: "Software Developer • AI Engineer • Cybersecurity",
    },
    {
      icon: "🧬",
      title: "Healthcare & Science",
      text: "Explore healthcare, biotechnology, pharmacy and research.",
      gradient: "linear-gradient(135deg,#06b6d4,#14b8a6)",
      careers: "Pharmacist • Biotech • Research Scientist",
    },
    {
      icon: "📊",
      title: "Business & Finance",
      text: "Discover management, finance, marketing and entrepreneurship.",
      gradient: "linear-gradient(135deg,#f59e0b,#f97316)",
      careers: "Business Analyst • Finance • Entrepreneur",
    },
    {
      icon: "🎨",
      title: "Creative Careers",
      text: "Design, media, content, animation and creative technology.",
      gradient: "linear-gradient(135deg,#ec4899,#f43f5e)",
      careers: "UI/UX • Product Designer • Creative Director",
    },
    {
      icon: "⚖️",
      title: "Law & Government",
      text: "Explore legal, public service and government career paths.",
      gradient: "linear-gradient(135deg,#6366f1,#3b82f6)",
      careers: "Lawyer • Civil Services • Policy Analyst",
    },
    {
      icon: "🚀",
      title: "Emerging Careers",
      text: "Discover new opportunities created by future technologies.",
      gradient: "linear-gradient(135deg,#8b5cf6,#d946ef)",
      careers: "Prompt Engineer • Robotics • Space Tech",
    },
  ];
  const stats = [
    {
      number: "01",
      title: "Discover",
      text: "Understand your interests, strengths and potential.",
      icon: "🧠",
    },
    {
      number: "02",
      title: "Match",
      text: "Find careers that actually fit your profile.",
      icon: "🎯",
    },
    {
      number: "03",
      title: "Plan",
      text: "Get a personalized roadmap for your chosen path.",
      icon: "🗺️",
    },
    {
      number: "04",
      title: "Grow",
      text: "Build skills, projects and experience step-by-step.",
      icon: "📈",
    },
  ];
  return (
    <div className="career-app">
      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div
          className="logo"
          onClick={() => navigate("/")}
        >
          <span className="logo-icon">✦</span>
          Career<span>Saathi</span>
        </div>
        <div className="nav-links">
          <a href="#home">
            Home
          </a>
          <a href="#careers">
            Explore Careers
          </a>
          <a href="#how-it-works">
            How It Works
          </a>
          <a href="#roadmap">
            Roadmap
          </a>
        </div>
        <div className="nav-actions">
          <button
            className="nav-profile"
            onClick={() => navigate("/my-profile")}
            title="My Profile"
          >
            👤
          </button>
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </nav>
      {/* =====================================================
          HERO
      ===================================================== */}
      <main className="hero" id="home">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>
        <div className="hero-content">
          <div className="badge hero-badge">
            <span className="pulse-dot"></span>
            AI-Powered Career Intelligence
          </div>
          <h1>
            Your Career.
            <br />
            <span>
              Your Path.
              <em> Your Future.</em>
            </span>
          </h1>
          <p className="hero-description">
            Stop guessing what comes next.
            <strong>
              CareerSaathi
            </strong>
            understands your interests, strengths and goals to help
            you discover the right career and build a path toward it.
          </p>
          <div className="hero-buttons">
            <button
              className="primary-btn hero-primary"
              onClick={() => navigate("/signup")}
            >
              <span>
                Start My Career Journey
              </span>
              <b>
                →
              </b>
            </button>
            <button
              className="secondary-btn"
              onClick={() => navigate("/careers")}
            >
              Explore Careers
            </button>
          </div>
          <div className="trust-text">
            <span>
              🧠 Personalized
            </span>
            <i>•</i>
            <span>
              🎯 Explainable
            </span>
            <i>•</i>
            <span>
              🚀 Future-focused
            </span>
          </div>
          <div className="hero-mini-stats">
            <div>
              <strong>
                AI
              </strong>
              <span>
                Career Guidance
              </span>
            </div>
            <div>
              <strong>
                360°
              </strong>
              <span>
                Career Journey
              </span>
            </div>
            <div>
              <strong>
                1:1
              </strong>
              <span>
                Personalized Path
              </span>
            </div>
          </div>
        </div>
        {/* AI VISUAL */}
        <div className="avatar-area">
          <div className="avatar-orbit orbit-a"></div>
          <div className="avatar-orbit orbit-b"></div>
          <div className="avatar-orbit orbit-c"></div>
          <div className="floating-card floating-card-one">
            <span>🎯</span>
            <div>
              <strong>
                Career Match
              </strong>
              <small>
                Personalized
              </small>
            </div>
          </div>
          <div className="floating-card floating-card-two">
            <span>🧠</span>
            <div>
              <strong>
                Saathi AI
              </strong>
              <small>
                Always with you
              </small>
            </div>
          </div>
          <div className="floating-card floating-card-three">
            <span>📈</span>
            <div>
              <strong>
                Your Progress
              </strong>
              <small>
                Growing every day
              </small>
            </div>
          </div>
          <div className="avatar-core">
            <AIAvatar />
          </div>
        </div>
      </main>
      {/* =====================================================
          MARQUEE
      ===================================================== */}
      <section className="career-marquee">
        <div className="marquee-track">
          <span>AI & MACHINE LEARNING</span>
          <i>✦</i>
          <span>CYBERSECURITY</span>
          <i>✦</i>
          <span>HEALTHCARE</span>
          <i>✦</i>
          <span>DATA SCIENCE</span>
          <i>✦</i>
          <span>DESIGN</span>
          <i>✦</i>
          <span>FINANCE</span>
          <i>✦</i>
          <span>ENTREPRENEURSHIP</span>
          <i>✦</i>
        </div>
      </section>
      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}
      <section
        className="section how-section"
        id="how-it-works"
      >
        <div className="section-heading">
          <div className="section-badge">
            HOW IT WORKS
          </div>
          <h2>
            From confusion to
            <span> clarity.</span>
          </h2>
          <p>
            CareerSaathi turns your interests, strengths and ambitions
            into a personalized career journey.
          </p>
        </div>
        <div className="steps">
          {stats.map((step) => (
            <div
              className="step-card premium-step"
              key={step.number}
            >
              <div className="step-top">
                <span className="step-number">
                  {step.number}
                </span>
                <span className="step-mini-icon">
                  {step.icon}
                </span>
              </div>
              <h3>
                {step.title}
              </h3>
              <p>
                {step.text}
              </p>
              <div className="step-progress">
                <span></span>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* =====================================================
          CAREER CATEGORIES
      ===================================================== */}
      <section
        className="section careers-section"
        id="careers"
      >
        <div className="section-heading">
          <div className="section-badge">
            EXPLORE POSSIBILITIES
          </div>
          <h2>
            Your future has
            <span> more than one path.</span>
          </h2>
          <p>
            Explore career worlds, understand what they involve and
            find the direction that feels right for you.
          </p>
        </div>
        <div className="career-grid">
          {careerCategories.map((career, index) => (
            <div
              className={`career-card ${
                activeCareer === index
                  ? "career-card-active"
                  : ""
              }`}
              key={career.title}
              onMouseEnter={() =>
                setActiveCareer(index)
              }
              onMouseLeave={() =>
                setActiveCareer(null)
              }
            >
              <div
                className="career-card-glow"
                style={{
                  background: career.gradient,
                }}
              ></div>
              <div className="career-card-top">
                <div className="career-icon">
                  {career.icon}
                </div>
                <span className="career-arrow">
                  ↗
                </span>
              </div>
              <h3>
                {career.title}
              </h3>
              <p>
                {career.text}
              </p>
              <div className="career-preview">
                {career.careers}
              </div>
              <button
                onClick={() => navigate(`/careers?group=${encodeURIComponent(career.title)}`)}
              >
                Explore
                <span>→</span>
              </button>
            </div>
          ))}
        </div>
      </section>
      {/* =====================================================
          WHY CAREERSAATHI
      ===================================================== */}
      <section className="why-section">
        <div className="why-content">
          <div className="section-badge">
            WHY CAREERSAATHI
          </div>
          <h2>
            Don't just choose
            <br />
            a career.
            <br />
            <span>
              Understand your path.
            </span>
          </h2>
          <p>
            Most students know what they want to become.
            The difficult part is knowing how to get there.
            CareerSaathi connects discovery, matching,
            skill-gap analysis and roadmap planning into one journey.
          </p>
          <div className="why-points">
            <div>
              <span>✓</span>
              Personalized career recommendations
            </div>
            <div>
              <span>✓</span>
              Explainable career matching
            </div>
            <div>
              <span>✓</span>
              Skill-gap analysis
            </div>
            <div>
              <span>✓</span>
              Personalized learning roadmap
            </div>
          </div>
          <button
            className="why-button"
            onClick={() => navigate("/assessment")}
          >
            Discover My Career Fit →
          </button>
        </div>
        <div className="why-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="orbit orbit-three"></div>
          <div className="core">
            <div>
              ✦
            </div>
            <strong>
              Saathi AI
            </strong>
            <small>
              Your Career Companion
            </small>
          </div>
          <div className="orbit-item item-one">
            🎯
          </div>
          <div className="orbit-item item-two">
            🧠
          </div>
          <div className="orbit-item item-three">
            🗺️
          </div>
          <div className="orbit-item item-four">
            📈
          </div>
        </div>
      </section>
      {/* =====================================================
          ROADMAP PREVIEW
      ===================================================== */}
      <section
        className="roadmap-preview"
        id="roadmap"
      >
        <div className="roadmap-preview-content">
          <div className="section-badge">
            YOUR NEXT MOVE
          </div>
          <h2>
            A career goal is just the beginning.
          </h2>
          <p>
            CareerSaathi helps turn your goal into a sequence of
            skills, projects and milestones you can actually follow.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/roadmap")}
          >
            Explore Roadmaps →
          </button>
        </div>
        <div className="roadmap-visual">
          <div className="roadmap-line"></div>
          <div className="roadmap-node node-one">
            <span>01</span>
            <strong>Discover</strong>
          </div>
          <div className="roadmap-node node-two">
            <span>02</span>
            <strong>Learn</strong>
          </div>
          <div className="roadmap-node node-three">
            <span>03</span>
            <strong>Build</strong>
          </div>
          <div className="roadmap-node node-four">
            <span>04</span>
            <strong>Launch</strong>
          </div>
        </div>
      </section>
      {/* =====================================================
          AI CTA
      ===================================================== */}
      <section className="ai-cta">
        <div className="ai-cta-glow"></div>
        <div className="ai-cta-content">
          <div className="section-badge">
            MEET SAATHI
          </div>
          <h2>
            Your questions.
            <br />
            <span>
              One intelligent companion.
            </span>
          </h2>
          <p>
            Whether you're confused about a career, wondering what
            to learn next or planning your roadmap — Saathi is here
            to help you move forward.
          </p>
          <button
            className="primary-btn"
            onClick={() => navigate("/dashboard")}
          >
            Talk to Saathi 🤖
          </button>
        </div>
      </section>
      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer>
        <div className="footer-logo">
          ✦ Career<span>Saathi</span>
        </div>
        <p>
          Your Career. Your Path. Your Future.
        </p>
        <div className="footer-links">
          <button onClick={() => navigate("/careers")}>
            Careers
          </button>
          <button onClick={() => navigate("/login")}>
            Login
          </button>
          <button onClick={() => navigate("/signup")}>
            Get Started
          </button>
        </div>
        <div className="footer-line"></div>
        <small>
          © 2026 CareerSaathi. Built to help students discover their path.
        </small>
      </footer>
    </div>
  );
}
export default Home;
