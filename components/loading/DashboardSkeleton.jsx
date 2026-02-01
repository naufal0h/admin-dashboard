export default function DashboardSkeleton() {
  return (
    <div>
      <div style={{ display: "flex", gap: 16, marginBottom: 32 }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              height: 80,
              width: 200,
              background: "#e5e7eb",
              borderRadius: 8,
              animation: "pulse 1.5s infinite",
            }}
          />
        ))}
      </div>

      <div style={{ display: "grid", gap: 32 }}>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              height: 300,
              background: "#e5e7eb",
              borderRadius: 8,
              animation: "pulse 1.5s infinite",
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
