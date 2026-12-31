export default function SectionLabel({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "acid" | "flare";
  className?: string;
}) {
  const styles =
    tone === "dark"
      ? "border-acid/40 text-acid"
      : tone === "acid"
        ? "border-void bg-void text-acid"
        : tone === "flare"
          ? "border-void bg-flare text-void"
          : "border-void bg-void text-acid";

  return (
    <span
      className={`kicker inline-flex items-center gap-2.5 border-2 px-3 py-1.5 ${styles} ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {children}
    </span>
  );
}
