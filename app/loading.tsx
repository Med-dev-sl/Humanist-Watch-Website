import LoadingSpinner from "@/app/components/loading-spinner";

export default function Loading() {
  return (
    <div className="relative flex min-h-[70vh] flex-1 items-center justify-center overflow-hidden bg-bone">
      <span className="pointer-events-none absolute inset-0 bg-grid-light opacity-50" />
      <div className="relative flex flex-col items-center gap-5">
        <LoadingSpinner size="lg" />
        <span className="kicker text-void/50">Loading</span>
      </div>
    </div>
  );
}
