import mongoose from "mongoose"

const leadSchema = new mongoose.Schema(
{
name: String,
phone: String,
lastMessage: String,
source: { type: String, default: "whatsapp" },
status: { type: String, default: "new" },
},
{ timestamps: true }
)

export default mongoose.model("Lead", leadSchema)
