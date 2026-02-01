import Stat from "@/models/Stat";

export async function getAggregatedStats(filter = "daily") {
  const pipeline = [];

  pipeline.push({
    $group: {
      _id: { date: "$date" },
      users: { $sum: "$users" },
      transactions: { $sum: "$transactions" },
      revenue: { $sum: "$revenue" },
    },
  });

  pipeline.push({ $sort: { "_id.date": 1 } });

  return Stat.aggregate(pipeline);
}
