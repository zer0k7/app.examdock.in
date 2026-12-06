import Container from "./Container";
import { RELEASE_TAG } from "../release";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-color)",
        paddingTop: "4rem",
        paddingBottom: "4rem",
      }}
    >
      <Container>
        <style>{`
          .footer-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
          @media (min-width: 768px) { .footer-grid { grid-template-columns: 2fr 1fr 1fr; } }
        `}</style>
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <a
              href="https://examdock.in"
              className="footer-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                textDecoration: "none",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "0.75rem",
                  background:
                    "linear-gradient(135deg, #6366f1, #a855f7, #ec4899)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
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
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
              <span
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                ExamDock
              </span>
            </a>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "300px",
                marginTop: "0.75rem",
              }}
            >
              The ultimate platform for university students to share and access
              previous year exam papers. Built by students, for students.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
              <a
                href="https://instagram.com/examdock"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="icon-link"
                style={{ color: "var(--text-muted)" }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text-muted)",
                marginBottom: "1rem",
              }}
            >
              Quick Links
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {[
                ["ExamDock Website", "https://examdock.in"],
                [`What's New (${RELEASE_TAG})`, "#whats-new"],
                ["Features", "#features"],
                ["Download", "#download"],
                ["Installation Guide", "#install-guide"],
              ].map(([label, href], i) => (
                <a
                  key={i}
                  href={href}
                  className="footer-link"
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--text-muted)",
                marginBottom: "1rem",
              }}
            >
              Legal & Support
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {[
                ["Privacy Policy", "https://examdock.in/privacy"],
                ["Terms of Service", "https://examdock.in/terms"],
                ["Support", "mailto:support@examdock.in"],
              ].map(([label, href], i) => (
                <a
                  key={i}
                  href={href}
                  className="footer-link"
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.375rem",
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border-color)",
            marginTop: "3rem",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
            © 2026 ExamDock. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
