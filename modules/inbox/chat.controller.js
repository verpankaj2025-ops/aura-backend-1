import Chat from "./chat.model.js"
import Message from "./message.model.js"

// ✅ GET ALL CHATS
export const getChats = async (req, res) => {
  const chats = await Chat.find().populate("leadId")
  res.json(chats)
}

// ✅ GET MESSAGES BY CHAT
export const getMessages = async (req, res) => {
  const { chatId } = req.params
  const messages = await Message.find({ chatId })
  res.json(messages)
}
