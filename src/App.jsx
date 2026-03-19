import { useState, useEffect, useRef } from "react";
import "./styles.css";

// ─── Data ───────────────────────────────────────────────────────────────────

const EXPERIENCE = [
  {
    company: "Corvex Limited",
    role: "Founder & CEO",
    period: "2025–",
    location: "Hong Kong",
    description:
      "B2B digital marketplace connecting LATAM/European importers with Chinese & US suppliers. Built supplier networks across 3 continents.",
    tags: ["B2B Marketplace", "Cross-border", "SAFE Fundraising"],
  },
  {
    company: "Tapago SA",
    role: "Co-Founder & Director",
    period: "2025–",
    location: "Argentina",
    description:
      "BCRA-licensed payment services provider (PSPCP #34.732). Designed payment infrastructure for Argentine businesses navigating complex currency controls.",
    tags: ["PSPCP License", "Compliance Software", "Vibe-coded"],
    highlight: true,
  },
  {
    company: "Proxicom SA",
    role: "Head of Intl. Trading & Ops",
    period: "2020–2025",
    location: "Córdoba, Argentina",
    description:
      "Argentine import company operating across LATAM, the US, and Europe. Managed international contracts (FOB/CIF/DDP), trade finance, FX risk, and end-to-end supply chain infrastructure. Structured entities in the US and UK to facilitate commercial operations. Responsible for all payments and international banking relationships.",
    tags: ["15+ Countries", "Trade Finance", "FX Risk"],
  },
  {
    company: "Killers 430",
    role: "Co-Founder",
    period: "2017–2018",
    location: "Córdoba, Argentina",
    description:
      "My first venture — a burger and lomito joint in Córdoba. It worked. I just decided to take a different road.",
    tags: ["Hamburguesas & Lomitos", "First venture"],
  },
];

const JURISDICTIONS = [
  {
    code: "AR",
    name: "Argentina",
    detail:
      "BCRA, UIF, ARCA, SIRCUPA — full regulatory navigation for PSPCP licensing, AML/CFT compliance, and tax reporting regimes",
    x: 30,
    y: 72,
  },
  {
    code: "US",
    name: "United States",
    detail:
      "Corporate tax structuring (Form 1120), multi-entity management, federal compliance for LLC operations",
    x: 22,
    y: 38,
  },
  {
    code: "HK",
    name: "Hong Kong",
    detail:
      "Company incorporation, banking relationships (DBS, HSBC), HKMA regulatory framework, multi-jurisdictional corporate structure",
    x: 80,
    y: 45,
  },
  {
    code: "UK",
    name: "United Kingdom",
    detail:
      "Trade operations, banking compliance, international payment corridors and FCA-adjacent frameworks",
    x: 48,
    y: 30,
  },
];

const TAPAGO_MILESTONES = [
  {
    label: "PSPCP License obtained",
    detail: "License #34.732 from Argentina's Central Bank (BCRA)",
  },
  {
    label: "Internal compliance software",
    detail:
      "Developed a complete Régimen Informativo reporting system — built solo through AI-assisted vibe-coding with no technical team",
  },
  {
    label: "7-module compliance platform",
    detail:
      "BCRA Régimen Informativo, UIF AML/CFT, ARCA, SIRCUPA, Document Management, Regulatory Intelligence, Executive Dashboard",
  },
  {
    label: "Full tech stack, zero engineers",
    detail:
      "Supabase (PostgreSQL + Auth + Storage) + React/TypeScript + Vercel — 19 database tables, production-ready",
  },
  {
    label: "Fraud management policy",
    detail:
      "Comprehensive 18-section Política de Gestión Integral de Fraude, production-ready for regulatory submission",
  },
  {
    label: "Go-to-market strategy",
    detail:
      "Argentina-China trade corridor targeting importers, with Wibond as white-label infrastructure partner",
  },
];

const SELF_TAUGHT = [
  {
    area: "Corporate Finance",
    source: "Damodaran's NYU Valuation courses, derivatives, investment theory",
    icon: "ƒ",
  },
  {
    area: "Full-stack Development",
    source: "Built production compliance systems via AI-assisted vibe-coding",
    icon: ">",
  },
  {
    area: "Blockchain & DeFi",
    source: "Protocol analysis, lending mechanics, tokenomics design",
    icon: "◎",
  },
  {
    area: "Regulatory Frameworks",
    source: "BCRA, UIF, ARCA, HKMA, FCA — learned by building, not reading",
    icon: "§",
  },
  {
    area: "AI & Automation",
    source: "Anthropic API, n8n workflows, Claude Code, multi-agent systems",
    icon: "◈",
  },
  {
    area: "Financial Derivatives",
    source: "Self-directed study, options pricing, risk modeling",
    icon: "∂",
  },
];

const EDUCATION = [
  {
    title: "BA Business Administration",
    school: "Universidad Blas Pascal",
    year: "2025",
  },
  {
    title: "International Exchange (Scholarship)",
    school: "Univ. Politécnica de Cartagena, Spain",
    year: "2023",
  },
  {
    title: "Law (2 years completed)",
    school: "Universidad Blas Pascal",
    year: "2015–17",
  },
];

const INTERESTS = [
  "Cross-border payments",
  "DeFi protocols",
  "Tokenomics",
  "LATAM fintech",
  "Regulatory tech",
  "AI-assisted dev",
  "Corporate finance",
  "Blockchain infrastructure",
  "Agentic commerce",
  "Agentic payments",
];

// ─── Hooks ──────────────────────────────────────────────────────────────────

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── Components ─────────────────────────────────────────────────────────────

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}s, transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ text }) {
  return (
    <FadeIn>
      <div className="section-label">
        <span>{text}</span>
        <div className="section-line" />
      </div>
    </FadeIn>
  );
}

function Photo({ src, alt, caption, aspectRatio = "3 / 4", width }) {
  return (
    <div style={{ width: width || "100%" }}>
      <div className="photo-wrapper" style={{ aspectRatio }}>
        <img src={src} alt={alt} />
      </div>
      {caption && <p className="photo-caption">{caption}</p>}
    </div>
  );
}

function ExperienceItem({ item, index }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <FadeIn delay={index * 0.07}>
      <div
        className={`exp-item ${item.description ? "clickable" : ""}`}
        onClick={() => item.description && setExpanded(!expanded)}
      >
        <div className="exp-header">
          <div>
            <h3 className="exp-company">
              {item.company}
              {item.highlight && <span className="badge">BCRA Licensed</span>}
            </h3>
            <p className="exp-role">
              {item.role}
              <span style={{ opacity: 0.5 }}> · {item.location}</span>
            </p>
          </div>
          <div className="exp-period">
            {item.period}
            {item.description && (
              <span
                className="exp-toggle"
                style={{
                  transform: expanded ? "rotate(45deg)" : "rotate(0deg)",
                }}
              >
                +
              </span>
            )}
          </div>
        </div>
        <div
          className="exp-body"
          style={{
            maxHeight: expanded ? "300px" : "0",
            opacity: expanded ? 1 : 0,
          }}
        >
          {item.description && <p className="exp-desc">{item.description}</p>}
          {item.tags && (
            <div className="exp-tags">
              {item.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

function JurisdictionMap() {
  const [active, setActive] = useState(null);
  return (
    <div>
      <div className="jmap-container">
        <svg
          className="jmap-lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {JURISDICTIONS.map((j, i) =>
            JURISDICTIONS.slice(i + 1).map((k, ki) => (
              <line
                key={i + "-" + ki}
                x1={j.x}
                y1={j.y}
                x2={k.x}
                y2={k.y}
                stroke="var(--border)"
                strokeWidth="0.15"
                strokeDasharray="0.8 0.8"
                style={{
                  opacity:
                    active === null ||
                    active === i ||
                    active === JURISDICTIONS.indexOf(k)
                      ? 0.6
                      : 0.1,
                  transition: "opacity 0.4s",
                }}
              />
            ))
          )}
        </svg>
        {JURISDICTIONS.map((j, i) => (
          <div
            key={j.code}
            className="jmap-dot"
            style={{ left: j.x + "%", top: j.y + "%" }}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
          >
            <div
              className={`jmap-circle ${active === i ? "active" : ""}`}
            >
              <span>{j.code}</span>
            </div>
            <span
              className={`jmap-label ${active === i ? "active" : ""}`}
            >
              {j.name}
            </span>
          </div>
        ))}
      </div>
      <div className={`jmap-detail ${active !== null ? "visible" : ""}`}>
        {active !== null ? (
          <>
            <p className="jmap-detail-title">
              {JURISDICTIONS[active].name}
            </p>
            <p className="jmap-detail-text">
              {JURISDICTIONS[active].detail}
            </p>
          </>
        ) : (
          <p className="jmap-hint">
            Hover over a jurisdiction to see regulatory experience →
          </p>
        )}
      </div>
    </div>
  );
}

function TapagoTimeline() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  return (
    <div className="timeline">
      <div className="timeline-line" />
      {TAPAGO_MILESTONES.map((m, i) => (
        <FadeIn key={i} delay={i * 0.08}>
          <div
            className="timeline-item"
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div
              className={`timeline-dot ${hoveredIdx === i ? "active" : ""}`}
            />
            <p className="timeline-label">{m.label}</p>
            <div
              className="timeline-detail"
              style={{ maxHeight: hoveredIdx === i ? "80px" : "0" }}
            >
              <p>{m.detail}</p>
            </div>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────────────────────

export default function App() {
  const [time, setTime] = useState("");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const cordoba = new Date(
        now.toLocaleString("en-US", {
          timeZone: "America/Argentina/Cordoba",
        })
      );
      setTime(
        cordoba.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    tick();
    const i = setInterval(tick, 30000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site">
      {/* Nav */}
      <nav
        className="nav"
        style={{
          background:
            scrollY > 100 ? "rgba(250,250,249,0.88)" : "transparent",
          backdropFilter: scrollY > 100 ? "blur(20px)" : "none",
        }}
      >
        <span className="nav-logo">TGM</span>
        <div className="nav-right">
          <span className="nav-time">{time} CBA</span>
          <a href="mailto:galarzamianitomas@gmail.com" className="nav-link">
            Email
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="hero-tag">Fintech · Crypto · International Trade</p>
            <h1 className="hero-name">
              <em>Tomás</em>{" "}
              Galarza Miani
            </h1>
            <p className="hero-desc">
              Entrepreneur who builds cross-border ventures from scratch.
              Navigating regulatory frameworks across 4 jurisdictions.
              Self-taught builder — from compliance software to financial
              models. Based in Córdoba. Open to the world.
            </p>
            <div className="hero-links">
              <a
                href="https://www.linkedin.com/in/tomas-galarza-270318250"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span className="arrow">↗</span>
              </a>
              <a href="mailto:galarzamianitomas@gmail.com">
                Email <span className="arrow">↗</span>
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <Photo
              src="/images/hero.jpeg"
              alt="Tomás Galarza Miani"
              caption="Córdoba, Argentina"
              width="clamp(180px, 22vw, 260px)"
            />
          </div>
        </div>
      </section>

      {/* Jurisdictions */}
      <section className="section">
        <SectionLabel text="Multi-Jurisdictional Experience" />
        <div className="two-col">
          <div>
            <FadeIn>
              <p className="section-intro">
                I've built and operated businesses across complex regulatory
                environments. Banking compliance, AML/KYC frameworks, corporate
                structuring — learned by doing, not by reading.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <JurisdictionMap />
            </FadeIn>
          </div>
          <FadeIn delay={0.25}>
            <Photo
              src="/images/hongkong.jpeg"
              alt="Hong Kong skyline"
              caption="Tsim Sha Tsui, Hong Kong — 2025"
            />
          </FadeIn>
        </div>
      </section>

      {/* Tapago */}
      <section className="section">
        <SectionLabel text="What we built at Tapago" />
        <div className="two-col tapago-grid">
          <FadeIn>
            <Photo
              src="/images/tapago-card.jpeg"
              alt="Tapago Mastercard"
              caption="The card that started it all"
              width="clamp(160px, 18vw, 220px)"
            />
          </FadeIn>
          <div>
            <FadeIn>
              <div className="story-box">
                <p className="story-label">The story</p>
                <p className="story-text">
                  The idea for Tapago came from years in international trade —
                  watching Argentine currency regulations create constant friction
                  for businesses trying to operate globally. I handled everything
                  personally: securing the BCRA license (PSPCP #34.732),
                  negotiating with payment infrastructure providers, and building
                  our own compliance software for regulatory reporting regimes
                  (Régimen Informativo) from scratch. I didn't hire engineers.
                  I became one.
                </p>
              </div>
            </FadeIn>
            <TapagoTimeline />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section narrow">
        <SectionLabel text="Experience" />
        {EXPERIENCE.map((item, i) => (
          <ExperienceItem key={item.company} item={item} index={i} />
        ))}
      </section>

      {/* Self-taught */}
      <section className="section narrow">
        <SectionLabel text="Self-taught" />
        <FadeIn>
          <p className="autodidact-title">
            I don't wait for someone to teach me.{" "}
            <em>I figure it out.</em>
          </p>
        </FadeIn>
        <div className="skill-grid">
          {SELF_TAUGHT.map((item, i) => (
            <FadeIn key={i} delay={i * 0.06}>
              <div className="skill-card">
                <span className="skill-icon">{item.icon}</span>
                <p className="skill-area">{item.area}</p>
                <p className="skill-source">{item.source}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="section narrow">
        <SectionLabel text="Education" />
        {EDUCATION.map((item, i) => (
          <FadeIn key={item.title} delay={i * 0.08}>
            <div className="edu-item">
              <div>
                <p className="edu-title">{item.title}</p>
                <p className="edu-school">{item.school}</p>
              </div>
              <span className="edu-year">{item.year}</span>
            </div>
          </FadeIn>
        ))}
      </section>

      {/* Interests */}
      <section className="section narrow">
        <SectionLabel text="What I care about" />
        <FadeIn delay={0.1}>
          <div className="interest-tags">
            {INTERESTS.map((tag) => (
              <span key={tag} className="interest-tag">
                {tag}
              </span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="section narrow cta">
        <FadeIn>
          <h2 className="cta-title">
            Let's build something <em>meaningful</em> together.
          </h2>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="cta-links">
            <a href="mailto:galarzamianitomas@gmail.com" className="cta-email">
              galarzamianitomas@gmail.com <span className="arrow">↗</span>
            </a>
            <span className="cta-phone">+54 9 3512 402607</span>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>© 2025 Tomás Galarza Miani</span>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/tomas-galarza-270318250"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
