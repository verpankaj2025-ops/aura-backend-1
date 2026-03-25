console.log("🔥 FLOW CALLED")
import { runAutomation } from "../automation/automation.engine.js"
import { generateAIReply } from "../ai/ai.service.js"
import Chat from "../inbox/chat.model.js"
import Message from "../inbox/message.model.js"
import Lead from "../leads/lead.model.js"

export const processIncomingMessage = async ({ phone, text }) => {
  try {
    // 1. Find or create lead
    let lead = await Lead.findOne({ phone })

    if (!lead) {
      lead = await Lead.create({
        phone,
        name: "Unknown",
        source: "whatsapp",
      })
    }

    // 2. Save incoming message
    const userMessage = await Message.create({
      text,
      sender: "customer",
      leadId: lead._id,
    })

    // 3. Run automation
    const automationResult = await runAutomation({
      lead,
      message: text,
    })

    let reply

    if (automationResult?.handled) {
      reply = automationResult.reply
    } else {
      // 4. AI fallback
      reply = await generateAIReply({
        lead,
        message: text,
      })
    }

    // 5. Save AI reply
    const aiMessage = await Message.create({
      text: reply,
      sender: "ai",
      leadId: lead._id,
    })

    return {
      lead,
      userMessage,
      aiMessage,
    }
  } catch (err) {
    console.error("FLOW ERROR:", err)
  }
}
