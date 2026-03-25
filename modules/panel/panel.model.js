import mongoose from "mongoose"

const panelSchema = new mongoose.Schema({
  userId: String,

  name: String,
  phone: String,

  leadScore: { type: Number, default: 0 },
  category: { type: String, default: "cold" },

  totalSpent: { type: Number, default: 0 },
  visitCount: { type: Number, default: 0 },

  lastVisit: Date,

  status: { type: String, default: "new" },
  paymentStatus: { type: String, default: "pending" }

}, { timestamps: true })

export default mongoose.model("Panel", panelSchema)
