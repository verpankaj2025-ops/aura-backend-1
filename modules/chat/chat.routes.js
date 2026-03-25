import express from "express"
import Lead from "../leads/lead.model.js"
import Rule from "../automation/rule.model.js"

const router = express.Router()

// ✅ GET (working already)
router.get("/", (req, res) => {
  res.json([{ sender: "customer", text: "Hello" }])
})

// ✅ POST (FIXED)
router.post("/", async (req, res) => {
  try {
    const { text, sender } = req.body

    console.log("Incoming:", text, sender)

    // 🔥 RULE MATCH
    const rules = await Rule.find({ isActive: true })

    let reply = null

    for (let rule of rules) {
      if (text.toLowerCase().includes(rule.keyword.toLowerCase())) {
        reply = rule.reply
        break
      }
    }

    // 👉 fallback
    if (!reply) {
      reply = "Default AI reply 🤖"
    }

    // 👉 Lead update
    let lead = await Lead.findOne({ phone: sender })

    if (!lead) {
      await Lead.create({
        name: "New Customer",
        phone: sender,
        lastMessage: text
      })
    } else {
      lead.lastMessage = text
      await lead.save()
    }

    console.log("Reply:", reply)

    res.json({ reply })

  } catch (err) {
    console.error("ERROR:", err)
    res.status(500).json({ error: err.message })
  }
})

export default router
