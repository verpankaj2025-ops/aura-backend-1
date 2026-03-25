import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chat"
  },
  sender: String,
  text: String
}, { timestamps: true })

export default mongoose.models.Message || mongoose.model("Message", messageSchema)
