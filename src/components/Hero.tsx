import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import { DIRECT_APK_URL, RELEASE_TAG, triggerDirectDownload } from "../release";

const highlights = ["Offline papers", "BGSBU results", "PDF comfort", "Secure lock"];

const stats = [
  ["Android", "7.0+"],
  ["Release", RELEASE_TAG],
  ["Build", "Stable"],
];

export default function Hero() {
  const ref = useScrollReveal();

  return (
    <section ref={ref} className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      <Container maxWidth="1280px">
        <div className="hero-shell">
          <div className="hero-copy">
            <div className="reveal hero-brand-row">
              <div className="app-mark">ED</div>
              <div>
                <p className="hero-kicker">ExamDock for Android</p>
                <p className="hero-version">Latest stable release {RELEASE_TAG}</p>
              </div>
            </div>

            <h1 className="reveal hero-title">
              Download exam papers.
              <span>Study offline.</span>
            </h1>

            <p className="reveal hero-subtitle">
              A fast, clean Android app for university papers, results, pinned
              notices, and a smoother PDF reading workflow.
            </p>

            <div className="reveal hero-actions">
              <a
                href={DIRECT_APK_URL}
                className="btn-primary hero-primary"
                onClick={(e) => {
                  e.preventDefault();
                  triggerDirectDownload(DIRECT_APK_URL);
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download APK
              </a>
              <a href="#download" className="btn-secondary hero-secondary">
                Choose variant
              </a>
            </div>

            <div className="reveal hero-highlight-row">
              {highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <div className="reveal hero-device-panel">
            <div className="hero-panel-top">
              <div>
                <p>Live app preview</p>
                <strong>ExamDock</strong>
              </div>
              <span>{RELEASE_TAG}</span>
            </div>

            <div className="hero-device-stage">
              <div className="hero-phone-shell float-animation">
                <div className="phone-mockup hero-phone-mockup">
                  <img
                    src="/screenshots/home-screen.jpeg"
                    alt="ExamDock app home screen"
                    className="hero-phone-image"
                  />
                </div>
              </div>
            </div>

            <div className="hero-stats">
              {stats.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
