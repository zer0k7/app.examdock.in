import { useScrollReveal } from "../hooks/useScrollReveal";
import { RELEASE_TAG } from "../release";
import Container from "./Container";
import Section from "./Section";

const updates = [
  "In-App APK Auto-Update Engine: Streams APK via expo-file-system with real-time progress, triggers Android system package installer via expo-intent-launcher, falls back to expo-sharing and browser.",
  "Update Modal UI Rewrite: Multi-state modal (idle → downloading → installing → error) with live gradient progress bar, MB counter, version badges, parsed release notes, and 3-tier button hierarchy.",
  "6-Hour Check Throttle: Persists last-check timestamp in AsyncStorage to avoid redundant GitHub API calls.",
  "Skip Version Persistence: Stores user-skipped version in AsyncStorage, suppresses future prompts for that release.",
  'Website Download Fallback: "Download from Website" routes to app.examdock.in portal.',
  "Fallback Chain: Intent launcher → sharing sheet → browser open for APK delivery on restricted devices.",
];

const premiumFeatures = [
  {
    title: "In-App Auto-Updates",
    desc: "Streams APK with real-time progress tracking, MB counter, and automatic Android package installer trigger.",
    icon: "reader",
  },
  {
    title: "Update Modal UI",
    desc: "Multi-state dialog (idle, downloading, installing, error) with live progress bar and release notes display.",
    icon: "pin",
  },
  {
    title: "Smart Check & Skip",
    desc: "6-hour check throttling and persistent version skipping via AsyncStorage to minimize network prompts.",
    icon: "lock",
  },
];

function Icon({ name }: { name: string }) {
  if (name === "lock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        <path d="M12 14v2" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m15 4 5 5-4 4v4l-2 2-4-4-5 5-1-1 5-5-4-4 2-2h4l4-4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3-3V5a1 1 0 0 1 1-1Z" />
      <path d="M8 8h7" />
      <path d="M8 12h6" />
    </svg>
  );
}

export default function WhatsNew() {
  const ref = useScrollReveal();

  return (
    <Section id="whats-new" compactMobile className="release-section">
      <Container>
        <div ref={ref} className="release-wrap">
          <div className="release-heading">
            <span className="reveal section-label">{RELEASE_TAG} Release</span>
            <h2 className="reveal release-title">
              Built for more reliable results and cleaner reading.
            </h2>
            <p className="reveal release-copy">
              ExamDock {RELEASE_TAG} upgrades the result source pipeline and adds
              premium controls that make the app feel sharper in daily use.
            </p>
          </div>

          <div className="release-board reveal">
            <div className="release-main">
              <div className="release-eyebrow">Technical updates</div>
              <h3>Result delivery is tougher now.</h3>
              <div className="release-timeline">
                {updates.map((point, index) => (
                  <div key={point} className="release-timeline-item">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="premium-grid">
              {premiumFeatures.map((feature) => (
                <article key={feature.title} className="premium-card">
                  <div className="premium-icon">
                    <Icon name={feature.icon} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
