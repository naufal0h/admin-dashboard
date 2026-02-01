"use client";

export default function StatCard({ title, value, subtitle }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        padding: 20,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        minWidth: 200,
      }}
    >
      <div style={{ fontSize: 14, color: "#6b7280" }}>{title}</div>
      <div style={{ fontSize: 28, fontWeight: 600, margin: "8px 0" }}>
        {value}
      </div>
      {subtitle && (
        <div style={{ fontSize: 12, color: "#9ca3af" }}>{subtitle}</div>
      )}
    </div>
  );
}
