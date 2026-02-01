"use client";

import { useEffect, useState } from "react";
import StatCard from "../../components/cards/StatCard";
import LineChart from "../../components/charts/LineChart";
import BarChart from "../../components/charts/BarChart";
import PieChart from "../../components/charts/PieChart";

export default function DashboardPage() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/stats?filter=daily");
        const json = await res.json();

        console.log("STATS RESPONSE:", json);

        const rows = Array.isArray(json.data) ? json.data : [];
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
        setError("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>{error}</div>;

  const labels = data.map((d) => d._id?.date || "-");
  const users = data.map((d) => d.users || 0);
  const transactions = data.map((d) => d.transactions || 0);

  return (
    <div>
      <h1>Dashboard</h1>

      <div style={{ display: "flex", gap: 16 }}>
        <StatCard title="Users" value={summary.users} />
        <StatCard title="Transactions" value={summary.transactions} />
        <StatCard
          title="Revenue"
          value={`Rp ${summary.revenue.toLocaleString("id-ID")}`}
        />
      </div>

      <div style={{ marginTop: 32, display: "grid", gap: 32 }}>
        <LineChart labels={labels} values={users} />
        <BarChart labels={labels} values={transactions} />
        <PieChart
          labels={["Users", "Transactions", "Revenue"]}
          values={[
            summary.users,
            summary.transactions,
            summary.revenue,
          ]}
        />
      </div>
    </div>
  );
}
