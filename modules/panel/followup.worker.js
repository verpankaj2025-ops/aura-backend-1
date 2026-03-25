import Panel from "./panel.model.js"
import axios from "axios"

// 🔐 CONFIG (अपनी values डालो)
const WHATSAPP_TOKEN = "PASTE_WHATSAPP_TOKEN"
const PHONE_NUMBER_ID = "PASTE_PHONE_ID"

// 🔥 SEND MESSAGE FUNCTION
const sendMessage = async (to, text) => {
  try {
    await axios.post(
      `https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to,
        text: { body: text }
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    )
    console.log("📤 Sent:", text)
  } catch (err) {
    console.log("❌ Send Error:", err.response?.data || err.message)
  }
}

// 🔥 AUTO FOLLOWUP CHECK (every 1 min)
setInterval(async () => {
  console.log("⏰ Checking followups...")

  const now = new Date()

  const users = await Panel.find({
    followUpDate: { $lte: now }
  })

  for (let user of users) {
    await sendMessage(user.phone, "Hi 👋 Just checking, would you like to book your session today?")

    // reset followup
    user.followUpDate = null
    await user.save()
  }

}, 60000)

// 🔥 MISSED LEAD FOLLOWUP (no response logic)
setInterval(async () => {
  const users = await Panel.find({
    visitCount: 1,
    followUpDate: null
  })

  for (let user of users) {
    await sendMessage(user.phone, "Hey 😊 Don’t miss our ₹1499 offer. Slots filling fast!")

    user.followUpDate = new Date(Date.now() + 86400000) // next day followup
    await user.save()
  }

}, 120000)
