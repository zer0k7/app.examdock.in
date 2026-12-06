import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import Section from "./Section";

const steps = [
  {
    num: "01",
    title: "Download the APK",
    desc: "Tap any download button on this page to download the latest .apk file directly.",
    icon: (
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
    ),
  },
  {
    num: "02",
    title: "Open the File",
    desc: "Tap the downloaded .apk file from your notification bar or file manager.",
    icon: (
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
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Allow Unknown Sources",
    desc: 'When prompted, tap "Settings" and enable "Allow from this source" for your browser.',
    icon: (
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Tap Install",
    desc: 'Go back and tap "Install". Wait for the installation to complete.',
    icon: (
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
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Open & Login",
    desc: "Launch ExamDock, sign in with your account, and start exploring papers!",
    icon: (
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
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function InstallGuide() {
  const ref = useScrollReveal();

  return (
    <Section id="install-guide">
      <Container maxWidth="700px">
        <div ref={ref}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="reveal section-label">Installation Guide</span>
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
              Install in <span className="gradient-text">5 easy steps</span>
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
              It's quick and easy — takes less than a minute.
            </p>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {steps.map((step, i) => (
              <div
                key={i}
                className="reveal glass-card"
                style={{ padding: "1.5rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "2.75rem",
                      height: "2.75rem",
                      borderRadius: "0.75rem",
                      background: "linear-gradient(135deg, #6366f1, #a855f7)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      flexShrink: 0,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span
                      style={{
                        fontSize: "0.6875rem",
                        fontWeight: 700,
                        color: "#818cf8",
                        letterSpacing: "0.08em",
                      }}
                    >
                      STEP {step.num}
                    </span>
                    <h3
                      style={{
                        fontSize: "1.0625rem",
                        fontWeight: 700,
                        marginTop: "0.125rem",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.7,
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
