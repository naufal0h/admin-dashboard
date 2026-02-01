import mongoose from "mongoose";

const StatSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      index: true, // 🔥 INDEX UTAMA
    },
    users: Number,
    transactions: Number,
    revenue: Number,
  },
  { timestamps: true }
);

// 🔥 OPTIONAL COMPOUND INDEX
StatSchema.index({ date: 1, users: 1 });
StatSchema.index({ date: 1, transactions: 1 });
StatSchema.index({ date: 1, revenue: 1 });

export default mongoose.models.Stat ||
  mongoose.model("Stat", StatSchema);
