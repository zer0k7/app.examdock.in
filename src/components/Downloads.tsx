import { useScrollReveal } from "../hooks/useScrollReveal";
import { APK_FILES, RELEASE_BASE_URL, RELEASE_TAG, triggerDirectDownload } from "../release";
import Container from "./Container";
import Section from "./Section";

const variants = [
  {
    name: "arm64 (Recommended)",
    file: APK_FILES.arm64,
    size: "48.6 MB",
    desc: "Most modern phones (2019+)",
    recommended: true,
  },
];

export default function Downloads() {
  const ref = useScrollReveal();

  return (
    <Section id="download">
      <Container>
        <div ref={ref}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="reveal section-label">Download</span>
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
              Get the <span className="gradient-text">APK</span>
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
              Latest release -{" "}
              <span style={{ color: "var(--text-primary)", fontWeight: 700 }}>
                {RELEASE_TAG}
              </span>{" "}
              - Android 7.0+
            </p>
          </div>

          <div
            className="reveal-stagger"
            style={{
              maxWidth: "640px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {variants.map((v, i) => (
              <div
                key={i}
                className="reveal glass-card hover-lift"
                style={{
                  padding: "1.25rem",
                  border: v.recommended
                    ? "1px solid rgba(99,102,241,0.35)"
                    : undefined,
                  boxShadow: v.recommended
                    ? "0 0 20px rgba(99,102,241,0.12)"
                    : undefined,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "2.75rem",
                      height: "2.75rem",
                      borderRadius: "0.75rem",
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      background: v.recommended
                        ? "linear-gradient(135deg, #6366f1, #a855f7)"
                        : "linear-gradient(135deg, #475569, #334155)",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "0.5rem",
                        marginBottom: "0.2rem",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: "0.9375rem",
                          color: "var(--text-primary)",
                        }}
                      >
                        {v.name}
                      </span>
                      {v.recommended && (
                        <span
                          style={{
                            fontSize: "0.625rem",
                            fontWeight: 700,
                            color: "#34d399",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            background: "rgba(52,211,153,0.1)",
                            border: "1px solid rgba(52,211,153,0.25)",
                            padding: "0.15rem 0.5rem",
                            borderRadius: "999px",
                          }}
                        >
                          Best for most
                        </span>
                      )}
                    </div>
                    <p
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--text-muted)",
                        margin: 0,
                      }}
                    >
                      {v.desc}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.8125rem",
                      color: "var(--text-muted)",
                      fontFamily: "monospace",
                      flexShrink: 0,
                      minWidth: "4.5rem",
                    }}
                  >
                    {v.size}
                  </span>
                  <a
                    href={`${RELEASE_BASE_URL}/${v.file}`}
                    className={v.recommended ? "btn-primary" : "btn-secondary"}
                    onClick={(e) => {
                      e.preventDefault();
                      triggerDirectDownload(`${RELEASE_BASE_URL}/${v.file}`);
                    }}
                    style={{
                      flex: 1,
                      minWidth: "180px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      padding: "0.6rem 1rem",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                    }}
                  >
                    <svg
                      width="15"
                      height="15"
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
                    Download
                  </a>
                </div>
              </div>
            ))}

            <div
              className="reveal"
              style={{
                textAlign: "center",
                marginTop: "0.25rem",
                fontSize: "0.8125rem",
                color: "var(--text-muted)",
              }}
            >
              Tap the button above to directly download the APK.
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
