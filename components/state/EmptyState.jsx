export function EmptyState({ message }) {
  return (
    <div style={{ padding: 40, textAlign: "center", color: "#6b7280" }}>
      {message || "No data available"}
    </div>
  );
}
