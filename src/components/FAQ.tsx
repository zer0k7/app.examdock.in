import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import Container from "./Container";
import Section from "./Section";

const faqs = [
  {
    q: "Is the app safe to install?",
    a: "Yes. The APK is distributed only through official ExamDock channels and release builds. We do not include malware, trackers, or suspicious permissions.",
  },
  {
    q: "Why is it not on the Play Store?",
    a: "Play Store publishing requires additional compliance and recurring overhead. Since ExamDock is a free, student-built project, we currently distribute the APK directly.",
  },
  {
    q: "Will I get updates?",
    a: "Yes. Whenever a new version is released, you can download and install the latest APK from this page. The app also notifies you when updates are available.",
  },
  {
    q: "Does the app work offline?",
    a: "Absolutely! Once you download papers, they're saved locally on your device. You can access them anytime without an internet connection.",
  },
  {
    q: "Is login required to use the app?",
    a: "Yes, a login is required to access exam papers. This helps us maintain quality and prevent misuse. You can sign in with your Google account for the fastest setup.",
  },
];

export default function FAQ() {
  const ref = useScrollReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq">
      <Container maxWidth="800px">
        <div ref={ref}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="reveal section-label">FAQ</span>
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
              Got <span className="gradient-text">questions?</span>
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
              Here are answers to the most common ones.
            </p>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {faqs.map((faq, i) => (
              <div key={i} className="reveal">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="glass-card faq-toggle"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "1.25rem 1.5rem",
                    cursor: "pointer",
                    border: "1px solid var(--border-color)",
                    background: "var(--bg-card)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "1rem",
                    }}
                  >
                    <h3 style={{ fontSize: "0.9375rem", fontWeight: 600 }}>
                      {faq.q}
                    </h3>
                    <div
                      style={{
                        width: "2rem",
                        height: "2rem",
                        borderRadius: "0.5rem",
                        border: "1px solid var(--border-color)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "transform 0.3s ease",
                        transform:
                          openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  <div
                    style={{
                      overflow: "hidden",
                      maxHeight: openIndex === i ? "200px" : "0px",
                      opacity: openIndex === i ? 1 : 0,
                      transition: "max-height 0.3s ease, opacity 0.3s ease",
                      marginTop: openIndex === i ? "1rem" : "0",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.7,
                        borderTop: "1px solid var(--border-light)",
                        paddingTop: "1rem",
                      }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
