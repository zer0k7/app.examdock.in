interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

export default function Container({
  children,
  className = "",
  maxWidth,
}: ContainerProps) {
  return (
    <div
      className={className}
      style={{
        maxWidth: maxWidth || "1200px",
        margin: "0 auto",
        paddingLeft: "clamp(0.9rem, 3.5vw, 1.5rem)",
        paddingRight: "clamp(0.9rem, 3.5vw, 1.5rem)",
        width: "100%",
      }}
    >
      {children}
    </div>
  );
}
