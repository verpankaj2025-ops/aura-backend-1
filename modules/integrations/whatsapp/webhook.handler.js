import fetch from "node-fetch"
import Rule from "../../automation/rule.model.js"

// VERIFY
export const verifyWebhook = (req, res) => {
  const VERIFY_TOKEN = "12345"

  const mode = req.query["hub.mode"]
  const token = req.query["hub.verify_token"]
  const challenge = req.query["hub.challenge"]

  if (mode && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge)
  }

  res.sendStatus(403)
}

// RECEIVE
export const receiveMessage = async (req, res) => {
  try {
    const entry = req.body.entry?.[0]
    const changes = entry?.changes?.[0]
    const message = changes?.value?.messages?.[0]

    if (!message) return res.sendStatus(200)

    const text = message.text?.body
    const from = message.from

    console.log("📩 Incoming:", text, from)

    const rules = await Rule.find({ isActive: true })

    let reply = null

    for (let rule of rules) {
      if (text.toLowerCase().includes(rule.keyword.toLowerCase())) {
        reply = rule.reply
        break
      }
    }

    if (!reply) reply = "Thank you! We will assist you shortly 😊"

    console.log("🧠 Reply:", reply)

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${process.env.PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: from,
          text: { body: reply }
        })
      }
    )

    const result = await response.json()

    console.log("📤 WhatsApp Response:", result)

    res.sendStatus(200)

  } catch (err) {
    console.error("❌ ERROR:", err)
    res.sendStatus(500)
  }
}
