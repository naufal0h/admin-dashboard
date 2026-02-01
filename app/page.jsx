"use client";

import { useEffect, useState } from "react";
import LineChart from "@/components/charts/LineChart";
import BarChart from "@/components/charts/BarChart";
import PieChart from "@/components/charts/PieChart";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

useEffect(() => {
  async function load() {
    try {
      const res = await fetch("/api/stats?filter=daily");
      const json = await res.json();

      console.log("STATS RESPONSE:", json);

      const rows = Array.isArray(json) ? json : [];
      setData(rows);

      const totals = rows.reduce(
        (acc, item) => {
          acc.users += item.users || 0;
          acc.transactions += item.transactions || 0;
          acc.revenue += item.revenue || 0;
          return acc;
        },
        { users: 0, transactions: 0, revenue: 0 }
      );

      setSummary(totals);
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  load();
}, []);



  if (!stats) {
    return <div>Loading dashboard...</div>;
  }

  const labels = data.map(
  (d) => d.date || d._id?.date || "-"
);
  const users = stats.chart.map((i) => i.users);
  const transactions = stats.chart.map((i) => i.transactions);

  return (
    <div style={{ padding: 32 }}>
      <h1>Dashboard</h1>

      {/* SUMMARY */}
      <div style={{ display: "flex", gap: 16 }}>
        <div>Total Users<br />{stats.summary.users}</div>
        <div>Total Transactions<br />{stats.summary.transactions}</div>
        <div>Total Revenue<br />Rp {stats.summary.revenue}</div>
      </div>

      {/* 🔥 CHART SECTION (INI YANG HILANG DI SCREENSHOT) */}
      <div style={{ marginTop: 40, display: "grid", gap: 40 }}>
        <LineChart labels={labels} values={users} />
        <BarChart labels={labels} values={transactions} />
        <PieChart
          labels={["Users", "Transactions", "Revenue"]}
          values={[
            stats.summary.users,
            stats.summary.transactions,
            stats.summary.revenue,
          ]}
        />
      </div>
    </div>
  );
}
