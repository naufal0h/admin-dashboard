"use client";

import "./chartRegistry";
import { Line } from "react-chartjs-2";

export default function LineChart({ labels, values }) {
  return (
    <div style={{ height: 320 }}>
      <Line
        data={{
          labels,
          datasets: [
            {
              label: "Users",
              data: values,
              borderColor: "rgba(59,130,246,1)",
              backgroundColor: "rgba(59,130,246,0.2)",
              tension: 0.4,
              fill: true,
              pointRadius: 4,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "top" },
            tooltip: {
              callbacks: {
                label: (ctx) => `Users: ${ctx.raw}`,
              },
            },
          },
          scales: {
            y: { beginAtZero: true },
          },
        }}
      />
    </div>
  );
}
