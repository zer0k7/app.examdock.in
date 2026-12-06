import { useEffect, useState } from "react";
import "./index.css";
import {
  PLAY_STORE_URL,
  RELEASE_TAG,
  SHORT_REDIRECT_URL,
} from "./release";

const version = RELEASE_TAG;

const designUpdates = [
  {
    title: "Redesigned screens and navigation",
    text: "Find your way around Home, Results, Study Vault, and Profile more easily.",
  },
  {
    title: "Midnight and Obsidian themes",
    text: "Choose a dark theme, customize your accent color, and manage app lock and storage in Preferences.",
  },
];

const studyUpdates = [
  {
    title: "My Downloads and offline reading",
    text: "Find downloaded and recently opened papers and notes in one place. Jump between pages and read downloaded files offline.",
  },
  {
    title: "Uploads, feedback, and result alerts",
    text: "Follow guided uploads, request missing papers in the app, and get more reliable result alerts.",
  },
];

const features = [
  [
    "download",
    "Offline Access",
    "Download papers once and access them anytime. No internet connection needed. Study anywhere on campus.",
  ],
  [
    "zap",
    "Infinite Scroll & Snappy Speed",
    "Native Android speed with smooth infinite scrolling, fast document retrieval, and snappy interactions.",
  ],
  [
    "search",
    "Fast On-Demand Search",
    "Filter by Program, Department, Branch, Semester, and Year to find exactly what you need in seconds.",
  ],
  [
    "bell",
    "Results & Paper Alerts",
    "Instant push notifications when new question papers, study notes, or university results are published.",
  ],
];

const steps = [
  [
    "Open on Google Play",
    'Tap the "Get it on Google Play" button on this page or search "ExamDock" in the Google Play Store on your device.',
  ],
  [
    "Install or update",
    "Choose Install, or tap Update if ExamDock is already on your device.",
  ],
  [
    "Open & Study Offline",
    "Browse past papers and notes, check BGSBU results, or download a paper to read offline.",
  ],
];

const faqs = [
  [
    "Where can I download the ExamDock app?",
    "ExamDock is officially published and available exclusively on the Google Play Store. You can install it directly for verified security, instant installation, and automatic background updates.",
  ],
  [
    "Is ExamDock completely free?",
    "Yes, ExamDock is 100% free with no hidden charges, in-app purchases, or paywalls. All previous year question papers, notes, and results are freely accessible to all students.",
  ],
  [
    "Does the app work offline?",
    "Yes! Any examination paper, note, or syllabus you open or download is securely cached offline on your phone so you can study anytime, anywhere without an active internet connection.",
  ],
  [
    "How do I share the app with friends or classmates?",
    "You can simply share our official short link app.examdock.in/play (or tap 'Copy Share Link'). When anyone opens it, they are instantly redirected to ExamDock on Google Play!",
  ],
  [
    "Is login required to use the app?",
    "No login is required to browse, search, and download question papers or check results. You only need to log in if you want to upload papers to help other students or save custom bookmarks.",
  ],
];

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}favicon.png`} alt="" />
    </span>
  );
}

function Icon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "playstore") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M3.609 1.814 13.792 12 3.61 22.186a2.046 2.046 0 0 1-.61-1.467V3.28c0-.57.228-1.096.609-1.466Z"
          fill="#00D3FF"
        />
        <path
          d="m17.187 8.605-3.395 3.395L3.61 1.814A1.996 1.996 0 0 1 4.73 1.48c.626 0 1.25.219 1.764.512l10.693 6.613Z"
          fill="#00F076"
        />
        <path
          d="m13.792 12 3.395 3.395-10.499 6.494a2.127 2.127 0 0 1-1.764.512 2.003 2.003 0 0 1-1.314-.597L13.792 12Z"
          fill="#FF3A44"
        />
        <path
          d="m21.03 10.978-3.843-2.373-3.395 3.395 3.395 3.395 3.843-2.373a1.95 1.95 0 0 0 0-3.414Z"
          fill="#FFBE00"
        />
      </svg>
    );
  }

  if (name === "download") {
    return (
      <svg {...common}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="M7 10l5 5 5-5" />
        <path d="M12 15V3" />
      </svg>
    );
  }

  if (name === "copy") {
    return (
      <svg {...common}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg {...common}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    );
  }

  if (name === "share") {
    return (
      <svg {...common}>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    );
  }

  if (name === "external") {
    return (
      <svg {...common}>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </svg>
    );
  }

  if (name === "chevron") {
    return (
      <svg {...common}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    );
  }

  if (name === "zap") {
    return (
      <svg {...common}>
        <path d="M13 2 3 14h8l-1 8 11-13h-8l1-7Z" />
      </svg>
    );
  }

  if (name === "search") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    );
  }

  if (name === "bell") {
    return (
      <svg {...common}>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    );
  }

  if (name === "telegram") {
    return (
      <svg {...common}>
        <path d="m22 2-7 20-4-9-9-4 20-7Z" />
        <path d="M22 2 11 13" />
      </svg>
    );
  }

  if (name === "sun") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("examdock-theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("examdock-theme", theme);
  }, [theme]);

  return {
    theme,
    toggle: () =>
      setTheme((current) => (current === "dark" ? "light" : "dark")),
  };
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const shortLink = SHORT_REDIRECT_URL;

  // Immediate redirect if URL parameters like ?play or ?download are present
  useEffect(() => {
    const search = window.location.search.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (
      search.includes("play") ||
      search.includes("download") ||
      search.includes("redirect") ||
      search.includes("dl") ||
      search.includes("app") ||
      hash === "#play"
    ) {
      window.location.replace(PLAY_STORE_URL);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) =>
            entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.15, rootMargin: "0px 0px -4% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const handleCopyShortLink = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shortLink);
      } else {
        const input = document.createElement("input");
        input.value = shortLink;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleShareApp = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "ExamDock — Exam Papers & Results",
          text: "Download ExamDock on Google Play to access university question papers, notes, and results offline!",
          url: shortLink,
        });
        return;
      } catch {
        // Fallback to copy link
      }
    }
    handleCopyShortLink();
  };

  return (
    <>
      <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="ExamDock home">
          <Mark />
          <span>ExamDock</span>
        </a>
        <div className="nav-actions">
          <span className="version-badge">{version}</span>
          <a
            className="nav-download"
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Play
          </a>
        </div>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-badge-wrap hero-load">
              <span className="hero-badge">ANDROID RELEASE {version}</span>
            </div>
            <h1 className="hero-load">
              ExamDock {version}
              <span>Redesigned for Android</span>
            </h1>
            <p className="hero-load">
              Browse past papers and notes, check BGSBU results, and keep downloads
              ready for offline study.
            </p>
            <div className="hero-buttons hero-load">
              <a
                className="btn btn-playstore"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download ExamDock on Google Play"
              >
                <Icon name="playstore" />
                <span className="btn-text-group">
                  <span className="btn-subtext">GET IT ON</span>
                  <span className="btn-maintext">Google Play</span>
                </span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleShareApp}
                aria-label="Share ExamDock app link"
              >
                <Icon name={copied ? "check" : "share"} />
                <span>{copied ? "Link Copied!" : "Share App"}</span>
              </button>

              <a className="btn btn-ghost hero-guide-btn" href="#install">
                Installation Guide <Icon name="external" />
              </a>
            </div>
          </div>
          <a
            className="scroll-hint"
            href="#release"
            aria-label="Scroll to release"
          >
            <Icon name="chevron" />
          </a>
        </section>

        <section id="release" className="section reveal">
          <div className="release-pill glass">
            <span>What’s new</span>
            <strong>ExamDock {version} on Google Play</strong>
          </div>
          <div className="release-grid">
            <article className="glass release-card tech-card">
              <span className="label">Design and preferences</span>
              <div className="release-items-list">
                {designUpdates.map((item) => (
                  <div className="release-item" key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </article>
            <article className="glass release-card premium-card">
              <span className="label amber">Reading and study tools</span>
              <div className="release-items-list">
                {studyUpdates.map((item) => (
                  <div className="release-item" key={item.title}>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="features" className="section reveal">
          <SectionIntro
            label="WHY USE THE APP"
            title="Everything you need, in your pocket"
            text="The ExamDock app gives you a faster, smoother way to find and download exam papers."
          />
          <div className="feature-grid">
            {features.map(([icon, title, text]) => (
              <article className="glass tilt-card" key={title}>
                <span className="feature-icon">
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="section reveal">
          <SectionIntro
            label="OFFICIAL DOWNLOAD"
            title="Install ExamDock on Android"
            text={`ExamDock ${version} is available on Google Play`}
          />
          <div className="download-showcase-card glass">
            <div className="showcase-content">
              <div className="card-badge-row">
                <span className="badge-pill badge-playstore">GOOGLE PLAY</span>
                <span className="badge-version">{version} Latest</span>
              </div>

              <div className="card-header-icon">
                <Icon name="playstore" />
                <div>
                  <h3>Google Play Store</h3>
                  <p>Official Android App for BGSBU Students</p>
                </div>
              </div>

              <p className="showcase-desc">
                Install ExamDock or update to the latest version from Google Play.
              </p>

              <div className="showcase-specs-grid">
                <div className="showcase-spec">
                  <span className="spec-label">Distribution</span>
                  <strong className="spec-value">Google Play</strong>
                </div>
                <div className="showcase-spec">
                  <span className="spec-label">Updates</span>
                  <strong className="spec-value">Automatic</strong>
                </div>
                <div className="showcase-spec">
                  <span className="spec-label">Platform</span>
                  <strong className="spec-value">Android 7.0+</strong>
                </div>
                <div className="showcase-spec">
                  <span className="spec-label">License</span>
                  <strong className="spec-value">Free, no ads</strong>
                </div>
              </div>
            </div>

            <div className="showcase-action-panel">
              <a
                className="btn btn-playstore showcase-btn"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Install ExamDock from Google Play"
              >
                <Icon name="playstore" />
                <span className="btn-text-group">
                  <span className="btn-subtext">GET IT ON</span>
                  <span className="btn-maintext">Install from Google Play</span>
                </span>
              </a>

              <div className="showcase-share-box">
                <span className="share-box-label">Share Short Link:</span>
                <div className="share-box-field">
                  <code>app.examdock.in/play</code>
                  <button
                    type="button"
                    className="share-copy-btn"
                    onClick={handleCopyShortLink}
                    aria-label="Copy short link"
                  >
                    <Icon name={copied ? "check" : "copy"} />
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <p className="share-box-hint">
                  Classmates opening this link are redirected straight to Google Play.
                </p>
              </div>
            </div>
          </div>
          <p className="download-note">
            Share the Google Play link with classmates who need past papers and notes.
          </p>
        </section>

        <section id="install" className="section reveal">
          <SectionIntro
            label="INSTALLATION GUIDE"
            title="Install in 3 easy steps"
            text="Install or update directly from Google Play."
          />
          <div className="steps">
            {steps.map(([title, text], index) => (
              <article className="step" key={title}>
                <span>{index + 1}</span>
                <div className="glass">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal">
          <SectionIntro
            label="FAQ"
            title="Got questions?"
            text="Here are answers to the most common ones."
          />
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article
                className={`faq glass ${openFaq === index ? "open" : ""}`}
                key={question}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{question}</span>
                  <i>
                    <Icon name="chevron" />
                  </i>
                </button>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal">
          <div className="cta-card">
            <span className="hero-badge" style={{ marginBottom: "1rem" }}>
              OFFICIAL RELEASE {version}
            </span>
            <h2>Get ExamDock for Android</h2>
            <p>
              Browse past papers, study notes, and BGSBU results from your phone.
            </p>
            <div className="cta-buttons">
              <a
                className="btn btn-playstore"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="playstore" />
                <span className="btn-text-group">
                  <span className="btn-subtext">GET IT ON</span>
                  <span className="btn-maintext">Google Play</span>
                </span>
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleShareApp}
              >
                <Icon name={copied ? "check" : "share"} />
                <span>{copied ? "Link Copied!" : "Share App"}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="brand" href="https://examdock.in">
              <Mark />
              <span>ExamDock</span>
            </a>
            <p>
              The ultimate platform for university students to share and access
              previous year exam papers and results. Built by students, for students.
            </p>
            <div className="footer-socials" role="group" aria-label="Social channels">
              <a className="footer-social" href="https://instagram.com/examdock">
                <Icon name="instagram" />
                <span>Instagram</span>
              </a>
              <a className="footer-social" href="https://t.me/examdockapp">
                <Icon name="telegram" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
          <div>
            <h3>Quick Links</h3>
            <a href="https://examdock.in" target="_blank" rel="noopener noreferrer">ExamDock Portal</a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Google Play Store</a>
            <a href="#release">What's New ({version})</a>
            <a href="#features">Features</a>
            <a href="#download">Download Options</a>
            <a href="#install">Installation Guide</a>
          </div>
          <div>
            <h3>Legal & Support</h3>
            <a href="https://examdock.in/privacy">Privacy Policy</a>
            <a href="https://examdock.in/terms">Terms of Service</a>
            <a href="mailto:support@examdock.in">Support</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright 2026 ExamDock. All rights reserved.</span>
        </div>
      </footer>

      <button
        className="theme-toggle"
        onClick={toggle}
        aria-label="Toggle theme"
      >
        <Icon name={theme === "dark" ? "sun" : "moon"} />
      </button>

      <a
        className={`mobile-sticky ${scrolled ? "show" : ""}`}
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="playstore" />
        <span>Get on Google Play</span>
      </a>
    </>
  );
}

function SectionIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <div className="section-intro">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
