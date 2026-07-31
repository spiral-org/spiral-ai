export default function LogLevelBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    debug: "bg-gray-100 text-gray-800",
    info: "bg-blue-100 text-blue-800",
    warn: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-800",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded ${colors[level] || "bg-gray-100"}`}>
      {level}
    </span>
  );
}
