export default function LoadingSpinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { box: "h-8 w-8 p-1.5", bar: "h-4 w-4" },
    md: { box: "h-12 w-12 p-2", bar: "h-6 w-6" },
    lg: { box: "h-16 w-16 p-2.5", bar: "h-9 w-9" },
  }[size];

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`relative inline-flex items-center justify-center border-2 border-void bg-acid shadow-brutal-sm ${sizes.box}`}
    >
      <span className={`block animate-spin border-2 border-void border-t-flare ${sizes.bar}`} />
    </span>
  );
}
