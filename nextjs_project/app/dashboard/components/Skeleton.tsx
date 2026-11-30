
type SkeletonProps = {
  rows?: number;
};

export default function Skeleton({ rows = 3 }: SkeletonProps) {
  return (
    <div className="border rounded-lg p-6 space-y-4 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-1/3" />

      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-4 bg-gray-200 rounded w-full"
        />
      ))}
    </div>
  );
}
