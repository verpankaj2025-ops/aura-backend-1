export const generateReply = (text, user) => {
  const msg = text.toLowerCase()

  let reply = ""
  let score = user.leadScore || 0

  // 🔥 MEMORY LOGIC
  const isRepeat = user.visitCount > 2 || user.totalSpent > 2000

  // 🔥 INTENT
  if (msg.includes("price")) {
    if (isRepeat) {
      reply = "Welcome back 😊 You get a special price ₹1299 (VIP offer)"
    } else {
      reply = "Our sessions start at ₹1499 😊 Want me to book a slot?"
    }
    score += 20
  }

  else if (msg.includes("book")) {
    reply = "Done 👍 I’ll reserve your slot. What time do you prefer?"
    score += 40
  }

  else if (msg.includes("offer")) {
    if (isRepeat) {
      reply = "Exclusive repeat customer deal 🔥 Upgrade to premium for ₹1999 only"
    } else {
      reply = "Today offer ₹1499 only 🔥 Limited slots left"
    }
    score += 30
  }

  else {
    reply = "Hi 👋 Welcome to Aura Wellness. How can I help you?"
    score += 5
  }

  // 🔥 UPSSELL ENGINE
  if (score > 60) {
    reply += "\n\n🔥 Upgrade available: Full Relax Therapy ₹2499 (recommended)"
  }

  // 🔥 CATEGORY
  let category = "cold"
  if (score > 60) category = "hot"
  else if (score > 30) category = "warm"

  return {
    reply,
    score,
    category
  }
}
