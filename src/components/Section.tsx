interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  compactMobile?: boolean;
}

export default function Section({
  children,
  id,
  className = "",
  compactMobile = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={className}
      style={{
        paddingTop: compactMobile
          ? "clamp(3.2rem, 8vw, 6rem)"
          : "clamp(4rem, 9vw, 6rem)",
        paddingBottom: compactMobile
          ? "clamp(3.2rem, 8vw, 6rem)"
          : "clamp(4rem, 9vw, 6rem)",
      }}
    >
      {children}
    </section>
  );
}
