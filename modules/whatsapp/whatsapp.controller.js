import { processIncomingMessage } from "../flow/message.flow.js"
import { getIO } from "../../core/socket.js"
import Panel from "../panel/panel.model.js"
import axios from "axios"
import { generateReply } from "../../services/ai.service.js"

const WHATSAPP_TOKEN = "PASTE_TOKEN"
const PHONE_NUMBER_ID = "PASTE_PHONE_ID"

// VERIFY
export const verifyWebhook = (req, res) => {
  const mode = req.query["hub.mode"]
  const token = req.query["hub.verify_token"]
  const challenge = req.query["hub.challenge"]

  if (mode && token === "myverifytoken") {
    return res.status(200).send(challenge)
  } else {
    return res.sendStatus(403)
  }
}

// RECEIVE + AI MEMORY
export const receiveMessage = async (req, res) => {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]
    if (!message) return res.sendStatus(200)

    const from = message.from
    const text = message.text?.body || ""

    let user = await Panel.findOne({ phone: from })

    if (!user) {
      user = await Panel.create({
        phone: from,
        visitCount: 1,
        totalSpent: 0
      })
    } else {
      user.visitCount += 1
      user.lastVisit = new Date()
    }

    // 🔥 NEW FLOW ENGINE (AI + Automation)
    const result = await processIncomingMessage({
      phone: from,
      text,
    })

    const ai = {
      reply: result?.aiMessage?.text || generateReply(text, user).reply,
      category: "auto",
      score: 50
    }

    user.leadScore = ai.score
    user.category = ai.category

    await user.save()

    console.log("🤖 AI:", ai)

    // 🔥 SEND REPLY
    await axios.post(
      `https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: ai.reply }
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    )

    // 🔥 LIVE UI
    const io = getIO()
    io.emit("receive_message", {
      from,
      text,
      aiReply: ai.reply,
      category: ai.category,
      repeat: user.visitCount
    })

    res.sendStatus(200)

  } catch (err) {
    console.log("❌ ERROR:", err.message)
    res.sendStatus(500)
  }
}
