import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import Section from "./Section";
import { DIRECT_APK_URL, triggerDirectDownload } from "../release";

export default function CTA() {
  const ref = useScrollReveal();

  return (
    <Section>
      <Container maxWidth="800px">
        <div ref={ref}>
          <div
            className="reveal glass-card"
            style={{
              padding: "clamp(2rem, 6vw, 4rem) clamp(1rem, 5vw, 2rem)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Gradient top border */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)",
              }}
            />

            <h2
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: 900,
                marginBottom: "1rem",
                letterSpacing: "-0.02em",
              }}
            >
              Start Using <span className="gradient-text">ExamDock</span>
              <br />
              Today
            </h2>

            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.0625rem",
                marginBottom: "2rem",
                maxWidth: "400px",
                margin: "0 auto 2rem auto",
                lineHeight: 1.7,
              }}
            >
              Join thousands of students who are already using ExamDock to ace
              their exams.
            </p>

            <a
              href={DIRECT_APK_URL}
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                triggerDirectDownload(DIRECT_APK_URL);
              }}
              style={{
                fontSize: "1rem",
                padding: "1rem 2.5rem",
                maxWidth: "100%",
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
              Download ExamDock App
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
