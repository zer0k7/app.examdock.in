import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import Section from "./Section";

const screens = [
  {
    src: "/screenshots/home-screen.jpeg",
    title: "Home Screen",
    desc: "Browse papers, search, and download — all in one place",
  },
  {
    src: "/screenshots/filter-ui.jpeg",
    title: "Smart Filters",
    desc: "Filter by branch, semester, year, and exam type",
  },
  {
    src: "/screenshots/profile.jpeg",
    title: "User Profile",
    desc: "Track uploads, favorites, and community activity",
  },
  {
    src: "/screenshots/upload.jpeg",
    title: "Upload Papers",
    desc: "Share papers with classmates in just two steps",
  },
];

export default function AppPreview() {
  const ref = useScrollReveal();

  return (
    <Section id="preview" compactMobile>
      <Container>
        <div ref={ref}>
          <div style={{ textAlign: "center", marginBottom: "2.2rem" }}>
            <span className="reveal section-label">What's Inside</span>
            <h2
              className="reveal"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 700,
                marginTop: "1rem",
                marginBottom: "1rem",
                letterSpacing: "-0.01em",
              }}
            >
              A peek inside the{" "}
              <span className="gradient-text">experience</span>
            </h2>
            <p
              className="reveal"
              style={{
                color: "var(--text-secondary)",
                maxWidth: "600px",
                margin: "0 auto",
                fontSize: "clamp(0.98rem, 2.6vw, 1.0625rem)",
                lineHeight: 1.7,
              }}
            >
              Intuitive design, powerful features. Here's what using ExamDock
              feels like.
            </p>

            <p
              className="reveal preview-swipe-hint"
              style={{
                marginTop: "0.8rem",
                color: "var(--text-muted)",
                fontSize: "0.78rem",
                letterSpacing: "0.02em",
              }}
            >
              Swipe to view more screens
            </p>
          </div>

          <style>{`
                        .preview-rail {
                            position: relative;
                        }

                        .preview-track {
                            display: flex;
                            gap: 0.9rem;
                            overflow-x: auto;
                            scroll-snap-type: x mandatory;
                            padding: 0.2rem 0.1rem 0.5rem;
                            -webkit-overflow-scrolling: touch;
                            scrollbar-width: none;
                        }

                        .preview-track::-webkit-scrollbar {
                            display: none;
                        }

                        .preview-item {
                            flex: 0 0 min(80vw, 320px);
                            scroll-snap-align: start;
                            text-align: center;
                        }

                        .preview-fade {
                            position: absolute;
                            top: 0;
                            bottom: 0;
                            width: 2.2rem;
                            pointer-events: none;
                            z-index: 5;
                        }

                        .preview-fade.left {
                            left: -0.1rem;
                            background: linear-gradient(to right, var(--bg-primary), rgba(2, 6, 23, 0));
                        }

                        .preview-fade.right {
                            right: -0.1rem;
                            background: linear-gradient(to left, var(--bg-primary), rgba(2, 6, 23, 0));
                        }

                        @media (min-width: 640px) {
                            .preview-swipe-hint {
                                display: none;
                            }

                            .preview-track {
                                display: grid;
                                grid-template-columns: repeat(2, minmax(0, 1fr));
                                gap: 1.5rem;
                                overflow-x: visible;
                                padding: 0;
                            }

                            .preview-item {
                                flex: initial;
                            }

                            .preview-fade {
                                display: none;
                            }
                        }

                        @media (min-width: 1024px) {
                            .preview-track {
                                grid-template-columns: repeat(4, minmax(0, 1fr));
                                gap: 1.75rem;
                            }
                        }
          `}</style>
          <div className="preview-rail">
            <div className="preview-fade left" aria-hidden="true" />
            <div className="preview-fade right" aria-hidden="true" />

            <div className="reveal-stagger preview-track">
              {screens.map((s, i) => (
                <div key={i} className="reveal preview-item">
                  <div
                    className="phone-mockup"
                    style={{ marginBottom: "1rem" }}
                  >
                    <img src={s.src} alt={s.title} loading="lazy" />
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      marginBottom: "0.25rem",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.8125rem",
                      color: "var(--text-muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
