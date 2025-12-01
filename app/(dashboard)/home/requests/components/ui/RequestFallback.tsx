export default function RequestFallback() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="animate-pulse bg-surface border border-border p-4 rounded-xl h-20"
        ></div>
      ))}
    </div>
  );
}
