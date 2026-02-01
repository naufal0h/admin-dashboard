"use client";

import "./chartRegistry";
import { Bar } from "react-chartjs-2";

export default function BarChart({ labels, values }) {
  return (
    <div style={{ height: 320 }}>
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: "Transactions",
              data: values,
              backgroundColor: "rgba(16,185,129,0.6)",
              borderRadius: 6,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "top" },
          },
          scales: {
            y: { beginAtZero: true },
          },
        }}
      />
    </div>
  );
}
