import mongoose from "mongoose"

const messageSchema = new mongoose.Schema(
{
sender: String,
receiver: String,
text: String,
type: { type: String, default: "text" },
seen: { type: Boolean, default: false },
},
{ timestamps: true }
)

export default mongoose.model("Message", messageSchema)
