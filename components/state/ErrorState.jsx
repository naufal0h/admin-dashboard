export function ErrorState({ message }) {
  return (
    <div style={{ padding: 40, textAlign: "center", color: "#dc2626" }}>
      ❌ {message || "Something went wrong"}
    </div>
  );
}
