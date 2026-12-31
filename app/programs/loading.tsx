import LoadingSpinner from "@/app/components/loading-spinner";

export default function ProgramsLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-bone">
      <LoadingSpinner size="lg" />
    </div>
  );
}
