"use client";

import "./chartRegistry";
import { Pie } from "react-chartjs-2";

export default function PieChart({ labels, values }) {
  return (
    <div style={{ height: 320, maxWidth: 420 }}>
      <Pie
        data={{
          labels,
          datasets: [
            {
              data: values,
              backgroundColor: [
                "rgba(59,130,246,0.7)",
                "rgba(16,185,129,0.7)",
                "rgba(245,158,11,0.7)",
              ],
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom" },
            tooltip: {
              callbacks: {
                label: (ctx) =>
                  `${ctx.label}: ${ctx.raw.toLocaleString("id-ID")}`,
              },
            },
          },
        }}
      />
    </div>
  );
}
