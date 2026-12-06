import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import Section from "./Section";

const features = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: "Offline Access",
    description:
      "Download papers once and access them anytime — no internet needed. Study anywhere.",
    gradient: "from-emerald-400 to-teal-500",
    shadow: "shadow-emerald-500/25",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: "Faster Performance",
    description:
      "Native Android speed. Instant loading, smooth scrolling, snappy interactions.",
    gradient: "from-amber-400 to-orange-500",
    shadow: "shadow-amber-500/25",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
    ),
    title: "Organized Filters",
    description:
      "Filter by Program, Branch, Semester, Year — find exactly what you need instantly.",
    gradient: "from-indigo-400 to-violet-500",
    shadow: "shadow-indigo-500/25",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
    title: "Real-time Notifications",
    description:
      "Instant push alerts when new papers are uploaded for your branches.",
    gradient: "from-pink-400 to-rose-500",
    shadow: "shadow-pink-500/25",
  },
];

export default function Features() {
  const ref = useScrollReveal();

  return (
    <Section id="features">
      <Container>
        <div ref={ref}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="reveal section-label">Why Use the App</span>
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
              Everything you need,{" "}
              <span className="gradient-text">in your pocket</span>
            </h2>
            <p
              className="reveal"
              style={{
                color: "var(--text-secondary)",
                maxWidth: "600px",
                margin: "0 auto",
                fontSize: "1.0625rem",
                lineHeight: 1.7,
              }}
            >
              The ExamDock app gives you a faster, smoother way to find and
              download exam papers.
            </p>
          </div>

          <div
            className="reveal-stagger"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "clamp(0.9rem, 3vw, 2rem)",
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                className="reveal glass-card hover-lift"
                style={{
                  padding: "clamp(1.1rem, 4vw, 2rem)",
                  textAlign: "center",
                }}
              >
                <div
                  className={`bg-linear-to-br ${f.gradient} ${f.shadow}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "3.5rem",
                    height: "3.5rem",
                    borderRadius: "1rem",
                    color: "white",
                    marginBottom: "1.5rem",
                    boxShadow: "0 8px 24px -4px",
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                  }}
                >
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
