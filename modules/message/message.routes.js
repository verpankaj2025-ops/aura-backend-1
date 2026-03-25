import express from "express"
import Message from "./message.model.js"

const router = express.Router()

// ✅ GET ALL MESSAGES
router.get("/", async (req, res) => {
try {
const messages = await Message.find().sort({ createdAt: 1 })
res.json(messages)
} catch (err) {
console.error("❌ Fetch Error:", err)
res.status(500).json({ error: "Failed to fetch messages" })
}
})

export default router

// ✅ CREATE MESSAGE (TEST + FLOW)
import { processIncomingMessage } from "../flow/message.flow.js"

router.post("/", async (req, res) => {
  try {
    const { phone, text } = req.body

    const result = await processIncomingMessage({
      phone,
      text,
    })

    res.json({
      success: true,
      reply: result?.aiMessage?.text,
    })

  } catch (err) {
    console.error("❌ MESSAGE ERROR:", err)
    res.status(500).json({ error: "Message failed" })
  }
})

